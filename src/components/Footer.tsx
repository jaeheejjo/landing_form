export default function Footer() {
  const socialLinks = [
    { label: "LinkedIn", href: "#", icon: "in" },
    { label: "YouTube", href: "#", icon: "▶" },
    { label: "Instagram", href: "#", icon: "◎" },
    { label: "Blog", href: "#", icon: "✍" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* 회사 정보 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">M</span>
              </div>
              <span className="text-white font-bold text-lg">MedAI</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              AI 기반 근골격계 재활 솔루션으로 더 건강한 세상을 만들어갑니다.
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-gray-700 flex items-center justify-center text-xs text-gray-400 hover:border-blue-500 hover:text-blue-400 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 주소 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">오피스</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-300 font-medium">한국 본사</p>
                <p className="text-gray-500 mt-0.5">
                  서울특별시 강남구 강남대로94길 10, 7층
                </p>
              </div>
              <div>
                <p className="text-gray-300 font-medium">미국 지사</p>
                <p className="text-gray-500 mt-0.5">
                  3003 North 1st Street, #221
                  <br />
                  San Jose, CA 95134
                </p>
              </div>
            </div>
          </div>

          {/* 사업자 정보 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">
              회사 정보
            </h4>
            <div className="space-y-1.5 text-sm text-gray-500">
              <p>상호명: 메드에이아이 주식회사</p>
              <p>대표이사: 홍길동</p>
              <p>사업자등록번호: 000-00-00000</p>
              <p className="mt-3">
                <a href="#" className="hover:text-blue-400 transition-colors">
                  개인정보처리방침
                </a>
                {" · "}
                <a href="#" className="hover:text-blue-400 transition-colors">
                  이용약관
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* 인증 뱃지 */}
        <div className="flex flex-wrap gap-3 items-center pb-8 border-b border-gray-800">
          {["ISO 13485", "FDA Class II", "식약처 인증", "GMP"].map((badge) => (
            <span
              key={badge}
              className="text-xs border border-gray-700 rounded px-2.5 py-1 text-gray-500"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="pt-6 text-xs text-gray-600 text-center">
          © 2026 MedAI Inc. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
