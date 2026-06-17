import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/kqH65giHCtmSyXx70EmEke/%EC%A7%80%EC%9B%90_-%EC%95%8C%EC%A0%9C%EA%B3%A0%EC%97%85%EC%97%A1%EC%97%85%EB%8D%B0%EC%9D%B4%ED%8A%B8%EB%B2%84%EC%A0%84-%EC%88%98%EC%97%85%EC%9E%90%EB%A3%8C?node-id=4030-11567",
    },
  },
  args: { open: true },
};
export default meta;
type Story = StoryObj<typeof Alert>;

export const Message: Story = {
  args: {
    message: "서비스 이용 약관이 변경되었습니다.\n확인 후 동의해 주세요.",
  },
};

export const TitleMessage: Story = {
  args: {
    title: "확인이 필요합니다",
    message: "서비스 이용 약관이 변경되었습니다.\n확인 후 동의해 주세요.",
  },
};

export const TwoButton: Story = {
  args: {
    title: "정말 삭제하시겠습니까?",
    message: "삭제된 데이터는 복구할 수 없습니다.\n신중하게 결정해 주세요.",
    twoButton: true,
    confirmLabel: "삭제",
    cancelLabel: "취소",
  },
};

export const WithBullets: Story = {
  args: {
    title: "변경 사항 안내",
    bulletItems: [
      "서비스 이용 약관이 업데이트되었습니다.",
      "개인정보 처리 방침이 변경되었습니다.",
      "위치 정보 수집 방식이 개선되었습니다.",
    ],
    twoButton: true,
  },
};

export const WithImage: Story = {
  args: {
    title: "업로드 완료",
    image: (
      <div
        className="flex h-14 w-14 items-center justify-center rounded-xl bg-surface text-title2-bold text-fg-muted"
        aria-hidden="true"
      >
        ✓
      </div>
    ),
    message: "파일이 성공적으로 업로드되었습니다.",
  },
};

export const ErrorCase: Story = {
  args: {
    title: "오류가 발생했습니다",
    message: "아래 오류 내용을 확인해 주세요.",
    errorLines: [
      "모델 파일 형식이 지원되지 않습니다.",
      "파일 크기가 허용 범위를 초과했습니다.",
      "네트워크 연결이 일시적으로 불안정합니다.",
    ],
  },
};
