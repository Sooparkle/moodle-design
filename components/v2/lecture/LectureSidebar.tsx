import Icon from "@/components/ui/Icon";
import {
  classroomFunctions,
  classroomMenu,
  curriculum,
  calendarLegend,
} from "@/data/mock";

/* v2 사이드바 — F-패턴/시각적 위계 원칙(Carbon)에 따라 학습 중 길찾기에
   가장 중요한 "강의 목차"·"수료 상태"를 위로, 관리성 위젯("강의실 기능"·
   "강의실 메뉴")을 아래로 재배치했다. 위젯 구성 자체는 basic과 동일
   (docs/design_guideline_v2.md §4.3). */

const calendarWeeks: (number | null)[][] = [
  [null, null, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24, 25, 26],
  [27, 28, 29, 30, 31, null, null],
];

function Widget({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="lecture-shortcut">
      <h3 className="shortcut-title">{title}</h3>
      {children}
    </section>
  );
}

export default function LectureSidebar() {
  return (
    <>
      <Widget title="강의 목차">
        <ul>
          {curriculum.map((s) => (
            <li key={s.title}>
              <a href="#">
                <span className="toc-name">{s.title}</span>
                <Icon name="chevronRight" size={14} className="chev" />
              </a>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="수료 상태">
        <div className="shortcut-body">
          관리자 또는 강사 권한으로 접속 시 수료상태 정보를 제공하지 않습니다.
        </div>
      </Widget>

      <Widget title="강의실 기능">
        <ul>
          {classroomFunctions.map((f) => (
            <li key={f.name}>
              <a href="#">
                <Icon name={f.icon} size={18} />
                {f.name}
              </a>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="강의실 메뉴">
        <ul>
          {classroomMenu.map((m) => (
            <li key={m.name}>
              <a href="#">
                <Icon name={m.icon} size={18} />
                {m.name}
              </a>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="달력">
        <div className="calendar">
          <div className="calendar-nav">
            <button aria-label="이전 달">
              <Icon name="chevronLeft" size={12} />
            </button>
            <strong>2026년 7월</strong>
            <button aria-label="다음 달">
              <Icon name="chevronRight" size={12} />
            </button>
          </div>
          <table className="calendar-table">
            <thead>
              <tr>
                {["월", "화", "수", "목", "금", "토", "일"].map((d) => (
                  <th key={d}>{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {calendarWeeks.map((week, i) => (
                <tr key={i}>
                  {week.map((day, j) => (
                    <td key={j} className={day === 6 ? "today" : undefined}>
                      {day ?? ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="calendar-legend">
            {calendarLegend.map((l) => (
              <li key={l.name}>
                <span className="dot" style={{ background: l.color }} />
                {l.name}
              </li>
            ))}
          </ul>
        </div>
      </Widget>
    </>
  );
}
