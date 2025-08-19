import { serialize } from "cookie";
import { oauth2Client } from "../../../lib/google";

export default async function handler(req, res) {
  const code = req.query.code;

  const { tokens } = await oauth2Client.getToken(code);
  //oauth2Client.setCredentials(tokens);

  //Langsung return json nek kene
  res.status(200).json(tokens);

  // Simpan tokens ke session / database biar bisa dipakai lagi
  // Untuk demo saya simpan di cookie
  //   res.setHeader(
  //     "Set-Cookie",
  //     `yt_tokens=${JSON.stringify(tokens)}; Path=/; HttpOnly`
  //   );

  //   res.setHeader(
  //   "Set-Cookie",
  //   serialize(
  //       "yt_tokens", JSON.stringify(tokens), {
  //       path: "/",
  //       httpOnly: true,
  //       sameSite: "lax",
  //       secure: process.env.NODE_ENV === "production",
  //       maxAge: 60 * 60 * 24 * 7, // 1 week (sesuaikan sesuai kebutuhan
  //       })
  //   );

  // res.redirect(`/?code=${JSON.stringify(tokens)}`); // kembali ke homepage
}
