import Header from "@/components/Header";
import Description from "@/components/roles/common/Description";
import React from "react";
import Dialog from "@/components/roles/common/Dialog";

const Tech = () => {
  const [dialog, setDialog] = React.useState({
    title: "",
    description: "",
    examples: [] as { name: string; url: string }[],
  });

  return (
    <Dialog.Root>
      <div className="text-[#0000ff] break-keep">
        <Header>테크니컬 마스터의 역할</Header>

        <br />

        <Description>
          테크니컬 마스터는 팀 내에서 기술적 설계와 구현을 담당합니다.
          아이디어가 확정된 후, 테크니컬 마스터는 이를 구현하기 위한 설계를{" "}
          <Dialog.Trigger
            onClick={() =>
              setDialog({
                title: "기술 설계도의 작성",
                description: `
                  청중들을 이해시킬 수 있도록 쉽고 간단하게 기술을 설명할 수 있는 자료를 작성합니다. 시각적인 정보를 적극적으로 활용하면 좋습니다.
                `,
                examples: [
                  {
                    name: "기술 설계도 예시",
                    url: "/ar-example.png",
                  },
                ],
              })
            }
          >
            다이어그램 등을 활용하여 작성
          </Dialog.Trigger>
          하고 프로토타입을 만들어내어 팀의 발표의 설득력과 현실성을 더해주어야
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

export default Tech;
