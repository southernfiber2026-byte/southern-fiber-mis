require('dotenv').config();

const DEFAULT_PHONE = process.env.WHATSAPP_GROUP_PHONE || '97577347415';

function buildWaMeUrl(message, phone = DEFAULT_PHONE) {
  const cleanPhone = String(phone).replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

async function dispatchWhatsAppAlert(message, phone = DEFAULT_PHONE) {
  const waMeUrl = buildWaMeUrl(message, phone);
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
  const apiToken = process.env.WHATSAPP_API_TOKEN;

  if (!webhookUrl) {
    return {
      mode: 'wa.me_link',
      delivered: false,
      waMeUrl,
      message,
    };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiToken ? { Authorization: `Bearer ${apiToken}` } : {}),
      },
      body: JSON.stringify({
        to: phone,
        messaging_product: 'whatsapp',
        type: 'text',
        text: { body: message },
      }),
    });
    const data = await res.json().catch(() => ({}));
    return {
      mode: 'webhook_auto',
      delivered: res.ok,
      status: res.status,
      response: data,
      waMeUrl,
      message,
    };
  } catch (err) {
    return {
      mode: 'webhook_error',
      delivered: false,
      error: err.message,
      waMeUrl,
      message,
    };
  }
}

module.exports = { buildWaMeUrl, dispatchWhatsAppAlert, DEFAULT_PHONE };
