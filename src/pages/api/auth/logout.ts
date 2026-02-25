import { NextApiRequest, NextApiResponse } from "next";
import { clearSessionCookie } from "@/auth/back/helpers/session";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  clearSessionCookie(res);
  res.status(200).json({ success: true });
}
