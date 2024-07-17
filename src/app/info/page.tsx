import React from "react";
import Header from "@/components/Header";
import SubHeader from "@/components/SubHeader";
import Item from "@/components/Item";

const InfoPage = () => {
  return (
    <div className="text-[2em]">
      <Header>안내사항</Header>

      <br />

      <SubHeader>팀 비용</SubHeader>
      <ul>
        <Item>해커톤 기간 내 1인 100,000 만원</Item>
      </ul>

      <br />

      <SubHeader>공간 이용</SubHeader>
      <ul>
        <Item>워크숍 룸 이용 가능 시간: 08-22시</Item>
        <Item>라운지 이용 가능 시간: 24시간 이용 가능</Item>
        <Item>
          라운지에서 간단한 간식 이외 식사 시에는 꼭 공유 주방을 사용하셔야
          합니다*
        </Item>
        <Item>라운지에서 지나친 소음은 자제 부탁드립니다*</Item>
      </ul>
    </div>
  );
};

export default InfoPage;
