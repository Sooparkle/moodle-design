/* Moodle 모듈 출력이 삽입되는 흰 카드 (.info_board 재현) */

export default function InfoBoard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={className ? `info-board ${className}` : "info-board"}>{children}</div>;
}
