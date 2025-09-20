import { useState, FormEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle } from "lucide-react";

interface Msg { from: "you" | "pharmacist"; text: string }

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { from: "pharmacist", text: "Bonjour! How can I help you today?" },
  ]);
  const [text, setText] = useState("");

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const next = [...messages, { from: "you", text }];
    setMessages(next);
    setText("");
    setTimeout(() => {
      setMessages((m) => [...m, { from: "pharmacist", text: "Thanks! We'll get back shortly." }]);
    }, 400);
  };

  return (
    <div className="container py-8 md:py-12">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><MessageCircle className="h-5 w-5"/> Chat with Pharmacist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[50vh] max-h-[520px] overflow-auto rounded-md border bg-background p-4">
            <ul className="space-y-3">
              {messages.map((m, i) => (
                <li key={i} className={m.from === "you" ? "text-right" : "text-left"}>
                  <span className={m.from === "you" ? "inline-block rounded-lg bg-primary text-primary-foreground px-3 py-2" : "inline-block rounded-lg bg-secondary px-3 py-2"}>
                    {m.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={send} className="mt-4 flex gap-2">
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your message..." />
            <Button type="submit">Send</Button>
          </form>
          <p className="mt-3 text-xs text-muted-foreground">Demo chat. Connect backend for real-time messaging.</p>
        </CardContent>
      </Card>
    </div>
  );
}
