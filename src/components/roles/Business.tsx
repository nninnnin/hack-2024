import Header from "@/components/Header";
import Description from "@/components/roles/common/Description";
import React from "react";
import Dialog from "@/components/roles/common/Dialog";

const Business = () => {
  const [dialog, setDialog] = React.useState({
    title: "",
    description: "",
    examples: [] as { name: string; url: string }[],
  });

  return (
    <Dialog.Root>
      <div className="text-[#34AC61]">
        <Header>비즈니스 마스터의 역할</Header>

        <br />

        <Description>
          비즈니스 마스터는 팀 내에서 사업적인 설계와 비즈니스 모델의 구상을
          담당합니다. 아이디어가 확정된 후, 비즈니스 마스터는 해당 사업의{" "}
          <Dialog.Trigger
            onClick={() =>
              setDialog({
                title: "타겟 분석",
                description:
                  "타겟 분석은 팀의 프로젝트를 시장에 출시하기 위한 타깃을 분석하는 일 입니다. 이를 통해 목표를 명확히 하고, 팀의 비즈니스 모델 구성의 기초를 확보할 수 있습니다.",
                examples: [
                  {
                    name: "비즈니스 페르소나 설정하기",
                    url: "https://blog.socialmkt.co.kr/1244",
                  },
                  {
                    name: "당근마켓의 타겟 분석과 비즈니스 기획",
                    url: "https://brunch.co.kr/@jhw28/11",
                  },
                ],
              })
            }
          >
            타깃에 대한 분석
          </Dialog.Trigger>
          과{" "}
          <Dialog.Trigger
            onClick={() =>
              setDialog({
                title: "비즈니스 모델",
                description:
                  "비즈니스 모델은 팀의 프로젝트를 시장에 출시하기 위한 수익 모델을 설계하는 일 입니다. 이를 통해 아이디어의 수익성을 검증할 수 있습니다.",
                examples: [
                  {
                    name: "비즈니스 마스터를 위한 참고자료(레벨나인 김선혁님 제공)",
                    url: "https://docs.google.com/presentation/d/1A9Z7Z2IgDwcEgllkMSnLUiCbcg8NWyznyiPDZxh2xcg/edit?usp=sharing",
                  },
                  {
                    name: "아마존의 비즈니스 모델 - 냅킨에 그릴정도로 간단한",
                    url: "https://media.licdn.com/dms/image/C5612AQHjXz9qciDNDg/article-inline_image-shrink_400_744/0/1520256912742?e=1724889600&v=beta&t=QN8U2WoM0utWPOD-BAIK7IE27VFaf0IsK6QhcQZMlVk",
                  },
                  {
                    name: "Radish 비즈니스 모델 분석",
                    url: "/bm-example.png",
                  },
                ],
              })
            }
          >
            비즈니스 모델에 대한 설명
          </Dialog.Trigger>
          을 필수적으로 포함한 내용을 준비하여 팀의 발표가 설득력을 갖출 수
          있도록 돕습니다.
        </Description>

        <Dialog.Overlay />
        <Dialog.Content>
          <Dialog.Title>{dialog.title}</Dialog.Title>
          <Dialog.Description>{dialog.description}</Dialog.Description>
          <Dialog.Examples examples={dialog.examples} />
        </Dialog.Content>
      </div>
    </Dialog.Root>
  );
};

export default Business;
