import { google } from "googleapis";
import fs from "fs";

const client_id = process.env.GOOGLE_CLIENT_ID;
const client_secret = process.env.GOOGLE_CLIENT_SECRET;
const redirect_uris = process.env.GOOGLE_REDIRECT_URI

export default async function handler(req, res) {
  try {
    // const credentials = JSON.parse(fs.readFileSync("credentials.json", "utf8"));
    // const { client_secret, client_id, redirect_uris } = credentials.web;

    const oAuth2Client = new google.auth.OAuth2(
      client_id,
      client_secret,
      redirect_uris
    );

    //const { tokens } = await oAuth2Client.getToken(decodeURIComponent(req.body.code));
    //oAuth2Client.setCredentials(tokens);
    const tokens = JSON.parse(decodeURIComponent(req.query.code));
    if (!tokens) return res.status(401).json({ error: "No accessToken found" });

    oAuth2Client.setCredentials(tokens);

    const gmail = google.gmail({ version: "v1", auth: oAuth2Client });
    let resList;

    // ambil email terbaru yang ada OTP
    if (req.query.type === "instagram") {
      resList = await gmail.users.messages.list({
        userId: "me",
        maxResults: 1,
        q: "subject:Confirm Email",
      });
    }
    if (req.query.type === "facebook") {
      resList = await gmail.users.messages.list({
        userId: "me",
        maxResults: 1,
        q: "subject:/\\d{5} adalah kode konfirmasi Facebook Anda/",
      });
    }

    if (!resList.data.messages || resList.data.messages.length === 0) {
      return res.json({ otp: null, message: "Tidak ada email OTP ditemukan" });
    }

    const msg = await gmail.users.messages.get({
      userId: "me",
      id: resList.data.messages[0].id,
    });

    let bodyData = "";
    if (msg.data.payload.parts) {
      bodyData = msg.data.payload.parts[0].body.data;
    } else {
      bodyData = msg.data.payload.body.data;
    }

    const body = Buffer.from(bodyData || "", "base64").toString("utf-8");
    const otp = body.match(/\b\d{6}\b/); // regex 6 digit

    res.json({ otp: otp ? otp[0] : null });
  } catch (err) {
    console.error("Gmail OTP Error:", err);
    res.status(500).json({ error: "Gagal ambil OTP" });
  }
}
