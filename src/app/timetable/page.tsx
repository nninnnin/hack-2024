import Header from "@/components/Header";
import Item from "@/components/Item";
import SubHeader from "@/components/SubHeader";
import React from "react";

const Timetable = () => {
  return (
    <div className="text-[2em]">
      <Header>타임테이블</Header>

      <br />

      <SubHeader>18일(목)</SubHeader>
      <ul>
        <Item>
          <div className="min-w-[100px]">11:00</div> 아이데이션 시작
        </Item>
        <Item>
          <div className="min-w-[100px]">15:00</div> 중간발표
        </Item>
        <Item>
          <div className="min-w-[100px]">22:00</div> 워크숍룸 클로즈
        </Item>
      </ul>

      <br />

      <SubHeader>19일(금)</SubHeader>
      <ul>
        <Item>
          <div className="min-w-[100px]">08:00</div> 워크숍룸 오픈
        </Item>
        <Item>
          <div className="min-w-[100px]">09:00</div> 발표자료 및 작업물 제출마감
        </Item>
        <Item>
          <div className="min-w-[100px]">10:00</div> 워크숍룸으로 전체 모이기
        </Item>

        <Item>
          <div className="min-w-[100px]">10:15</div> 발표 시작
        </Item>
        <Item>
          <div className="min-w-[100px]">11:30</div> 발표 종료
        </Item>
        <Item>
          <div className="min-w-[100px]">12:00</div> 평가 진행, 점심시간
        </Item>

        <Item>
          <div className="min-w-[100px]">13:00</div> 시상
        </Item>
        <Item>
          <div className="min-w-[100px]">14:00</div> 해커톤 종료
        </Item>
      </ul>
    </div>
  );
};

export default Timetable;
