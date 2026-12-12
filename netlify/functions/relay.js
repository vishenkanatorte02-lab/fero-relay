const TARGET = "https://fero-orders.vishenkanatorte02.workers.dev";

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 200, body: "FERO relay is running" };
  }
  try {
    const r = await fetch(TARGET, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: event.body,
    });
    return { statusCode: r.status, body: await r.text() };
  } catch (e) {
    return { statusCode: 502, body: "relay error" };
  }
};
