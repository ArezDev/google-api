import { google } from "googleapis";
import fs from "fs";

const client_id = process.env.GOOGLE_CLIENT_ID;
const client_secret = process.env.GOOGLE_CLIENT_SECRET;
const redirect_uris = process.env.GOOGLE_REDIRECT_URI;

export default async function handler(req, res) {
  const code = req.query.code;
  // const credentials = JSON.parse(fs.readFileSync("credentials.json", "utf8"));
  // const { client_secret, client_id, redirect_uris } = credentials.web;

  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris
  );

  const { tokens } = await oAuth2Client.getToken(code);
  console.log(JSON.stringify(tokens));
  // fs.writeFileSync("token.json", JSON.stringify(tokens));

  return res.status(200).json(tokens);
  //res.send("✅ Token berhasil disimpan. Sekarang coba /api/gmail-otp untuk ambil kode OTP");
}
