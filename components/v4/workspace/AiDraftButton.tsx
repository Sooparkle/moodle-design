"use client";

import Icon from "@/components/ui/Icon";

/* ③-3 문항 초안 생성 — 생성물은 반드시 "초안" 상태로 들어오고,
   교수자 검토·승인 후에만 준비됨이 된다(§3.2-3, §3.3 승인 게이트).
   백엔드 없는 목업: canned 초안 3개를 지연 후 추가한다. */

export default function AiDraftButton({
  generating,
  onGenerate,
}: {
  generating: boolean;
  onGenerate: () => void;
}) {
  return (
    <button
      type="button"
      className="v4-ws-ai-draft"
      disabled={generating}
      onClick={onGenerate}
    >
      <Icon name="pencil" size={14} />
      {generating ? "초안 생성 중…" : "이 차시 교안으로 OX 문항 3개 초안"}
    </button>
  );
}
