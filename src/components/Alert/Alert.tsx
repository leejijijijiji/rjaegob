import type { ReactNode } from "react";
import { Button } from "../Button/Button";
import { TwoButton } from "../Button/TwoButton";

export interface AlertProps {
  /** 오버레이 포함 표시 여부 — 기본 true */
  open?: boolean;
  /** 상단 타이틀 (없으면 타이틀 영역 생략) */
  title?: string;
  /** 본문 메시지 텍스트 */
  message?: string;
  /** 아이콘/이미지 영역 (image 계열 변형) */
  image?: ReactNode;
  /** 불릿(•) 리스트 항목 (bullet-list 계열 변형) */
  bulletItems?: string[];
  /** 에러박스 내 스크롤 텍스트 줄 목록 (errorcase 변형) */
  errorLines?: string[];
  /** 에러박스 내 커스텀 콘텐츠 (errorcase2 변형) */
  errorNode?: ReactNode;
  /** true = 취소+확인 이중 버튼 / false = 단일 확인 버튼 — 기본 false */
  twoButton?: boolean;
  /** 확인 버튼 라벨 — 기본 '확인' */
  confirmLabel?: string;
  /** 취소 버튼 라벨 — 기본 '취소' */
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  className?: string;
}

/**
 * Alert(모달 확인 다이얼로그).
 * Figma "Popup" 컴포넌트 11개 변형을 props 조합으로 커버한다.
 * Button / TwoButton 을 재사용하며, 모든 색·간격·반경은 토큰 참조.
 */
export function Alert({
  open = true,
  title,
  message,
  image,
  bulletItems,
  errorLines,
  errorNode,
  twoButton = false,
  confirmLabel = "확인",
  cancelLabel = "취소",
  onConfirm,
  onCancel,
  className,
}: AlertProps) {
  if (!open) return null;

  return (
    <div
      style={{ backgroundColor: "var(--color-overlay)" }}
      className="fixed inset-0 flex items-center justify-center"
    >
      <div
        className={[
          "flex w-96 flex-col items-center gap-6 rounded-xl bg-bg p-6 shadow-3",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {title && (
          <p className="w-full text-center text-title3-bold text-fg">{title}</p>
        )}

        {image && (
          <div className="flex items-center justify-center">{image}</div>
        )}

        {message && (
          <p className="w-full text-center text-body1-regular text-fg-muted">
            {message}
          </p>
        )}

        {bulletItems && bulletItems.length > 0 && (
          <ul className="flex w-full flex-col gap-1">
            {bulletItems.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  className="mt-0.5 shrink-0 text-body2-regular text-fg-muted"
                  aria-hidden="true"
                >
                  •
                </span>
                <span className="text-body2-regular text-fg-muted">{item}</span>
              </li>
            ))}
          </ul>
        )}

        {errorLines && errorLines.length > 0 && (
          <div className="max-h-32 w-full overflow-y-auto rounded-md bg-surface p-4">
            <ul className="flex flex-col gap-1">
              {errorLines.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="mt-0.5 shrink-0 text-body2-regular text-fg-muted"
                    aria-hidden="true"
                  >
                    •
                  </span>
                  <span className="text-body2-regular text-fg-muted">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {errorNode && (
          <div className="w-full rounded-md bg-surface p-4">{errorNode}</div>
        )}

        <div className="w-full">
          {twoButton ? (
            <TwoButton
              size="md"
              cancelLabel={cancelLabel}
              confirmLabel={confirmLabel}
              onCancel={onCancel}
              onConfirm={onConfirm}
            />
          ) : (
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
