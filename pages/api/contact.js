import { supabase } from "@/lib/supabase";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res
      .status(405)
      .json({ success: false, message: "Please make a POST request. " });

  //   const contactData = {
  //     fullName: "Aliya",
  //     email: "test",
  //     subject: "booking",
  //     message: "dilf",
  //   };

  const contactData = JSON.parse(req.body);

  const { error } = await supabase.from("contact").insert([contactData]);

  if (error)
    res
      .status(500)
      .json({ success: false, message: "could not send your message" });

  //success message
  res.status(200).json({ success: true, message: "thanks for your message! " });
}
