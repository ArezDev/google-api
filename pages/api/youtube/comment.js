import { google } from "googleapis";
import cookie from "cookie";
import { oauth2Client } from "../../../lib/google";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  try {
    // Ambil tokens dari cookie
    // const cookies = cookie.parse(req.headers.cookie || "");
    // if (!cookies.yt_tokens) return res.status(401).json({ error: "Not logged in" });

    //const tokens = JSON.parse(cookies.yt_tokens);
    const tokens = JSON.parse(decodeURIComponent(req.body.accessToken)); // Ambil dari body request untuk demo
    if (!tokens) return res.status(401).json({ error: "Not logged in" });
    oauth2Client.setCredentials(tokens);

    const youtube = google.youtube({ version: "v3", auth: oauth2Client });

    const { videoId, text } = req.body;

    const response = await youtube.commentThreads.insert({
      part: "snippet",
      requestBody: {
        snippet: {
          videoId,
          topLevelComment: {
            snippet: { textOriginal: text },
          },
        },
      },
    });

    res.status(200).json({ success: true, data: response.data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
