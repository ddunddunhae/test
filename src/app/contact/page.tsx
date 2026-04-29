"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // 모든 필수 필드가 채워져야 버튼 활성화
  const isFormValid =
    name.trim() !== "" && email.trim() !== "" && message.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setStatus("loading");
    setErrorMessage("");

    const { error } = await supabase.from("contact_submissions").insert([
      {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        // created_at은 DB default(now())로 자동 저장됨
      },
    ]);

    if (error) {
      setStatus("error");
      setErrorMessage("제출 중 오류가 발생했습니다. 다시 시도해 주세요.");
      return;
    }

    setStatus("success");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-background-default-default text-text-default-default font-sans py-24">
      <div className="max-w-6xl mx-auto px-8 space-y-16">

        {/* Section Header */}
        <section className="space-y-6">
          <p className="text-text-brand-default font-medium text-lg uppercase tracking-wider">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text-default-default">교육 문의 &amp; 협업</h1>
          <p className="text-text-default-secondary text-lg max-w-2xl leading-relaxed">
            기업 출강, 온라인 강의 협업, 또는 디자인 관련 문의가 있으시면 이메일로 편하게 연락주세요.
          </p>
        </section>

        {/* Success State */}
        {status === "success" && (
          <div className="max-w-4xl rounded-xl border border-border-brand-default bg-background-brand-subtle p-6">
            <p className="text-text-brand-default font-medium">
              ✓ 문의가 성공적으로 접수되었습니다. 빠른 시일 내에 답변 드리겠습니다.
            </p>
          </div>
        )}

        {/* Contact Form */}
        {status !== "success" && (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-4xl"
          >
            {/* Form Left (Name, Email) */}
            <div className="space-y-8">
              <div className="space-y-3">
                <label htmlFor="name" className="text-text-default-default font-medium block">이름</label>
                <Input
                  id="name"
                  placeholder="이름을 입력하세요"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === "loading"}
                />
              </div>
              <div className="space-y-3">
                <label htmlFor="email" className="text-text-default-default font-medium block">이메일</label>
                <Input
                  id="email"
                  type="email"
                  placeholder="이메일 주소를 입력하세요"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                />
              </div>
            </div>

            {/* Form Right (Message, Submit Button) */}
            <div className="space-y-8 flex flex-col">
              <div className="space-y-3 flex-grow flex flex-col">
                <label htmlFor="message" className="text-text-default-default font-medium block">문의 내용</label>
                <Textarea
                  id="message"
                  placeholder="문의하실 내용을 입력하세요"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-grow"
                  disabled={status === "loading"}
                />
              </div>

              {/* Error message */}
              {status === "error" && (
                <p className="text-text-danger-default text-sm">{errorMessage}</p>
              )}

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="medium"
                  className="w-full"
                  disabled={!isFormValid || status === "loading"}
                >
                  {status === "loading" ? "전송 중..." : "메시지 보내기"}
                </Button>
              </div>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
