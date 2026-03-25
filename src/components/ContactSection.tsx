"use client";

import { useState } from "react";

const subjectOptions = [
  "파트너십 문의",
  "제품 문의",
  "채용 문의",
  "홍보/PR",
  "투자(IR)",
  "기타",
];

type FormState = {
  name: string;
  organization: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  privacy: boolean;
};

type FormErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  privacy?: string;
};

const initialForm: FormState = {
  name: "",
  organization: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  privacy: false,
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "이름을 입력해 주세요.";
    if (!form.email.trim()) {
      newErrors.email = "이메일을 입력해 주세요.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "올바른 이메일 형식이 아닙니다.";
    }
    if (!form.subject) newErrors.subject = "문의 유형을 선택해 주세요.";
    if (!form.message.trim()) newErrors.message = "문의 내용을 입력해 주세요.";
    if (!form.privacy) newErrors.privacy = "개인정보처리방침에 동의해 주세요.";
    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json();
      alert("제출 중 오류가 발생했습니다: " + (data.error ?? "알 수 없는 오류"));
      return;
    }
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* 왼쪽: 안내 텍스트 */}
          <div>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Contact Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-6">
              함께 더 나은
              <br />
              재활의 미래를 만들어요
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              파트너십, 제품 도입, 투자 등 어떤 문의든 환영합니다.
              <br />
              빠르게 검토 후 연락드리겠습니다.
            </p>

            {/* 연락처 정보 */}
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700">이메일</p>
                  <p className="text-sm text-gray-500 mt-0.5">contact@medai.co.kr</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700">본사</p>
                  <p className="text-sm text-gray-500 mt-0.5">서울특별시 강남구 강남대로94길 10, 7층</p>
                </div>
              </div>
            </div>
          </div>

          {/* 오른쪽: 폼 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
                  <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">문의가 접수되었습니다</h3>
                <p className="text-gray-500 text-sm mb-6">빠른 시일 내에 이메일로 연락드리겠습니다.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm text-blue-600 font-medium hover:underline"
                >
                  다시 문의하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 이름 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      이름 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="홍길동"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                        errors.name
                          ? "border-red-400 focus:border-red-400"
                          : "border-gray-200 focus:border-blue-500"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                    )}
                  </div>

                  {/* 소속 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      소속 / 기관
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={form.organization}
                      onChange={handleChange}
                      placeholder="회사명 또는 병원명"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 이메일 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      이메일 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                        errors.email
                          ? "border-red-400 focus:border-red-400"
                          : "border-gray-200 focus:border-blue-500"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                    )}
                  </div>

                  {/* 연락처 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      연락처
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="010-0000-0000"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* 문의 유형 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    문의 유형 <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors bg-white ${
                      errors.subject
                        ? "border-red-400 focus:border-red-400 text-gray-400"
                        : form.subject
                        ? "border-gray-200 focus:border-blue-500 text-gray-900"
                        : "border-gray-200 focus:border-blue-500 text-gray-400"
                    }`}
                  >
                    <option value="" disabled>
                      문의 유형을 선택해 주세요
                    </option>
                    {subjectOptions.map((opt) => (
                      <option key={opt} value={opt} className="text-gray-900">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
                  )}
                </div>

                {/* 문의 내용 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    문의 내용 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="문의하실 내용을 자세히 적어 주세요."
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors resize-none ${
                      errors.message
                        ? "border-red-400 focus:border-red-400"
                        : "border-gray-200 focus:border-blue-500"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                {/* 개인정보 동의 */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="privacy"
                      checked={form.privacy}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                    />
                    <span className="text-sm text-gray-500 leading-relaxed">
                      <a href="#" className="text-blue-600 hover:underline font-medium">
                        개인정보처리방침
                      </a>
                      에 동의합니다. 수집된 정보는 문의 응대 목적으로만 사용됩니다.{" "}
                      <span className="text-red-500">*</span>
                    </span>
                  </label>
                  {errors.privacy && (
                    <p className="mt-1 text-xs text-red-500 ml-7">{errors.privacy}</p>
                  )}
                </div>

                {/* 제출 버튼 */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                      전송 중...
                    </>
                  ) : (
                    "문의 보내기"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
