import Header from "@/components/Header";
import Description from "@/components/roles/common/Description";
import React from "react";
import Dialog from "@/components/roles/common/Dialog";

const Visual = () => {
  const [dialog, setDialog] = React.useState({
    title: "",
    description: "",
    examples: [] as { name: string; url: string }[],
  });

  return (
    <Dialog.Root>
      <div className="text-[#ffff00] break-keep">
        <Header>비주얼 마스터의 역할</Header>

        <br />

        <Description>
          비주얼 마스터는 팀 내에서 비주얼 구현의 전략과 실행을 담당합니다.
          아이디어가 확정된 후, 비주얼 마스터는{" "}
          <Dialog.Trigger
            onClick={() =>
              setDialog({
                title: "디자인 컨셉/키 비주얼에 대한 설명",
                description:
                  "디자인 컨셉/키 비주얼은 팀의 프로젝트를 대표하는 비주얼 이미지입니다. 이를 통해 팀의 프로젝트를 설명하고, 팀의 비주얼리티를 전달할 수 있습니다.",
                examples: [
                  {
                    name: "키 비주얼 예시",
                    url: "/key-visual-example.png",
                  },
                  {
                    name: "디자인 컨셉트 예시",
                    url: "https://miro.medium.com/v2/resize:fit:3840/1*oK37J-zldIrfnD9LUSchmQ.jpeg",
                  },
                ],
              })
            }
          >
            디자인 컨셉/키 비주얼에 대한 설명
          </Dialog.Trigger>
          과{" "}
          <Dialog.Trigger
            onClick={() =>
              setDialog({
                title: "목업 또는 와이어프레임",
                description:
                  "목업 또는 와이어프레임 작성을 통해 서비스의 구조와 사용성, 비주얼리티를 검증할 수 있습니다.",
                examples: [
                  {
                    name: "목업 예시",
                    url: "https://s3-alpha.figma.com/hub/file/5391638624/5eff6368-a163-42ec-a5ba-105cb53c575c-cover.png",
                  },
                  {
                    name: "와이어프레임 예시",
                    url: "/wireframe-example.png",
                  },
                ],
              })
            }
          >
            디자인 목업 또는 와이어프레임
          </Dialog.Trigger>{" "}
          을 만들어 팀의 비주얼리티를 설득력있게 발표할 수 있도록 도와야 합니다.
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

export default Visual;
