import { oauth2Client } from "../../../lib/google";

export default async function handler(req, res) {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: ["https://www.googleapis.com/auth/youtube.force-ssl"],
  });
  res.redirect(url);
}
