import React from "react";
import Header from "@/components/Header";
import Description from "@/components/roles/common/Description";
import Dialog from "@/components/roles/common/Dialog";

const Moderator = () => {
  const [dialog, setDialog] = React.useState({
    title: "",
    description: "",
    examples: [] as { name: string; url: string }[],
  });

  return (
    <Dialog.Root>
      <div className="text-[#FF4EA8]">
        <Header>모더레이터의 역할</Header>

        <br />

        <Description>
          모더레이터는 팀 내에서 사업적인 설계와 비즈니스 모델의 구상을
          담당합니다. 아이디어가 확정된 후, 모더레이터는{" "}
          <Dialog.Trigger
            onClick={() =>
              setDialog({
                title: "아이디어 도출 과정",
                description:
                  "팀원들의 아이디어 도출 과정을 기록하고 정리하여 팀의 아이데이션이 설득력을 갖추고 추후 확장성을 높일 수 있도록 돕습니다.",
                examples: [
                  {
                    name: "아이디어 도출 과정 기록 예시",
                    url: "https://velog.io/@junho5336/%ED%94%BC%EC%9B%80-%EC%95%84%EC%9D%B4%EB%94%94%EC%96%B4-%EB%8F%84%EC%B6%9C%EA%B3%BC%EC%A0%95",
                  },
                ],
              })
            }
          >
            팀원들의 아이디어 도출 과정을 기록
          </Dialog.Trigger>
          하고 정리합니다. 또한, 디렉터 및 마스터들과 긴밀히 협력하여 발표자료를
          정리하고{" "}
          <Dialog.Trigger
            onClick={() =>
              setDialog({
                title: "효과적인 발표 전략",
                description:
                  "발표 내용의 순서, 팀의 장점을 살리기 위한 내용 별 분량 조절 등 효과적으로 발표를 진행하기 위한 전략을 수립합니다.",
                examples: [
                  {
                    name: "어떻게 발표를 잘 할 수 있는가?",
                    url: "https://brunch.co.kr/@10c85dddd5234fb/110",
                  },
                  {
                    name: "프레젠테이션 잘하는 7가지 방법",
                    url: "https://blog.newswire.co.kr/?p=9584",
                  },
                ],
              })
            }
          >
            효과적인 발표 전략을 수립
          </Dialog.Trigger>
          합니다.
        </Description>
      </div>

      <Dialog.Overlay />
      <Dialog.Content>
        <Dialog.Title>{dialog.title}</Dialog.Title>
        <Dialog.Description>{dialog.description}</Dialog.Description>
        <Dialog.Examples examples={dialog.examples} />
      </Dialog.Content>
    </Dialog.Root>
  );
};

export default Moderator;
