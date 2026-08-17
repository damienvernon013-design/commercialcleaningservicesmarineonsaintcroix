const CRM_ENDPOINT = "https://thequotemasters.com/crm_api/api.php?action=push_lead";

function splitName(fullName) {
  const trimmed = String(fullName || "").trim().replace(/\s+/g, " ");
  if (!trimmed) return { first_name: "", last_name: "" };
  const parts = trimmed.split(" ");
  if (parts.length === 1) return { first_name: parts[0], last_name: "" };
  return { first_name: parts[0], last_name: parts.slice(1).join(" ") };
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const token = process.env.CRM_API_TOKEN;
  if (!token) {
    res.status(500).json({ ok: false, error: "Server misconfigured" });
    return;
  }

  const body = typeof req.body === "object" && req.body !== null ? req.body : {};

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").replace(/[^\d]/g, "");

  if (!name || !phone) {
    res.status(400).json({ ok: false, error: "Name and phone are required" });
    return;
  }

  const { first_name, last_name } = splitName(name);

  const payload = {
    zip: "",
    customer: {
      company_name: String(body.business || "").trim(),
      first_name,
      last_name,
      position: "",
      phone,
      email: String(body.email || "").trim(),
      email2: "",
      address: "",
      service_address: "",
      notes: [
        body.sqft ? `Sq ft: ${body.sqft}` : "",
        body.message ? String(body.message).trim() : "",
      ]
        .filter(Boolean)
        .join(" | "),
    },
    industry: 23,
    questions: [],
    appointments: [],
    number_of_quotes: "1",
    utm_source: String(body.utm_source || "").slice(0, 255),
  };

  try {
    const crmResponse = await fetch(CRM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const text = await crmResponse.text();

    if (!crmResponse.ok) {
      res.status(502).json({ ok: false, error: "Lead system unavailable" });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(502).json({ ok: false, error: "Lead system unavailable" });
  }
};
