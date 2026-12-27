
export default async function handler(req, res) {
  const backendUrl = process.env.ROSC_BACKEND_URL;
  const apiKey = process.env.ROSC_API_KEY;

  if (!backendUrl || !apiKey) {
    return res.status(500).json({
      error: "Backend configuration missing"
    });
  }

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const allowedParams = [
    "auth",
    "days",
    "facilityId",
    "unit"
  ];

  try {
    const url = new URL(backendUrl);

    url.searchParams.set("endpoint", "dashboard");
    url.searchParams.set("key", apiKey);

    for (const param of allowedParams) {
      const value = req.query[param];

      if (typeof value === "string" && value.length > 0) {
        url.searchParams.set(param, value);
      }
    }

    const response = await fetch(url.toString());
    const result = await response.json();

    return res.status(response.status).json(result);

  } catch (error) {
    return res.status(502).json({
      error: "Dashboard backend connection failed"
    });
  }
}
