
// Vercel Serverless Function — Meta Conversions API
// O token fica protegido no servidor, na variável META_ACCESS_TOKEN.

const PIXEL_ID = "1189863956748352";

const ALLOWED_EVENTS = new Set([
  "PageView",
  "Lead",
  "InitiateCheckout",
  "Contact",
  "QuizCompleto",
  "ViuOferta"
]);

const ALLOWED_HOSTS = new Set([
  "shopspeed.vercel.app"
]);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const token = process.env.META_ACCESS_TOKEN;

  if (!token) {
    return res.status(500).json({
      ok: false,
      error: "META_ACCESS_TOKEN não configurado"
    });
  }

  const body = req.body || {};

  const eventName =
    typeof body.eventName === "string" ? body.eventName : "";

  const eventId =
    typeof body.eventId === "string" ? body.eventId : "";

  const sourceUrl =
    typeof body.eventSourceUrl === "string"
      ? body.eventSourceUrl
      : "";

  if (!ALLOWED_EVENTS.has(eventName)) {
    return res.status(400).json({
      ok: false,
      error: "Evento não permitido"
    });
  }

  if (!/^[A-Za-z0-9_-]{8,100}$/.test(eventId)) {
    return res.status(400).json({
      ok: false,
      error: "eventId inválido"
    });
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(sourceUrl);
  } catch (_) {
    return res.status(400).json({
      ok: false,
      error: "URL do evento inválida"
    });
  }

  if (
    parsedUrl.protocol !== "https:" ||
    !ALLOWED_HOSTS.has(parsedUrl.hostname)
  ) {
    return res.status(403).json({
      ok: false,
      error: "Origem não permitida"
    });
  }

  const userAgent = req.headers["user-agent"] || "";
  const forwardedFor = req.headers["x-forwarded-for"] || "";
  const clientIp = String(forwardedFor).split(",")[0].trim();

  const fbp =
    typeof body.fbp === "string" && body.fbp.length <= 200
      ? body.fbp
      : undefined;

  const fbc =
    typeof body.fbc === "string" && body.fbc.length <= 500
      ? body.fbc
      : undefined;

  const userData = {
    client_user_agent: userAgent
  };

  if (clientIp) {
    userData.client_ip_address = clientIp;
  }

  if (fbp) {
    userData.fbp = fbp;
  }

  if (fbc) {
    userData.fbc = fbc;
  }

  const event = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: sourceUrl,
    action_source: "website",
    user_data: userData
  };

  try {
    const endpoint = new URL(
      `https://graph.facebook.com/v25.0/${PIXEL_ID}/events`
    );

    endpoint.searchParams.set("access_token", token);

    const payload = {
      data: [event]
    };

    // Código usado somente para identificar eventos de teste na Meta.
    if (process.env.META_TEST_EVENT_CODE) {
      payload.test_event_code =
        process.env.META_TEST_EVENT_CODE;
    }

    const metaResponse = await fetch(endpoint.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await metaResponse.json();

    if (!metaResponse.ok || result.error) {
      console.error(
        "Meta CAPI error:",
        result.error ? result.error.code : metaResponse.status
      );

      return res.status(502).json({
        ok: false,
        error: "Meta não aceitou o evento"
      });
    }

    return res.status(200).json({
      ok: true,
      events_received: result.events_received || 1
    });

  } catch (error) {
    console.error(
      "Meta CAPI request failed:",
      error && error.message
    );

    return res.status(502).json({
      ok: false,
      error: "Falha ao enviar evento para Meta"
    });
  }
};
