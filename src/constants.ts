export enum Roles {
  "BusinessMaster" = "비즈니스 마스터",
  "Moderator" = "모더레이터",
  "TechnicalMaster" = "테크니컬 마스터",
  "VisualMaster" = "비주얼 마스터",
}

export const ROLE_COLORS = {
  [Roles.BusinessMaster]: "#34AC61",
  [Roles.Moderator]: "#FF4EA8",
  [Roles.TechnicalMaster]: "#0000FF",
  [Roles.VisualMaster]: "#FFFF00",
};

export const NAMES = {
  이동규: {
    role: Roles.TechnicalMaster,
    isDirector: true,
  },
  설정민: {
    role: Roles.TechnicalMaster,
    isDirector: true,
  },
  최경훈: {
    role: Roles.TechnicalMaster,
    isDirector: false,
  },
  최은빈: {
    role: Roles.TechnicalMaster,
    isDirector: false,
  },
  정해수: {
    role: Roles.TechnicalMaster,
    isDirector: false,
  },
  정휘윤: {
    role: Roles.BusinessMaster,
    isDirector: true,
  },
  조근하: {
    role: Roles.BusinessMaster,
    isDirector: false,
  },
  송지훈: {
    role: Roles.BusinessMaster,
    isDirector: true,
  },
  김용우: {
    role: Roles.BusinessMaster,
    isDirector: true,
  },
  염주원: {
    role: Roles.VisualMaster,
    isDirector: false,
  },
  김은재: {
    role: Roles.VisualMaster,
    isDirector: false,
  },
  박지연: {
    role: Roles.VisualMaster,
    isDirector: false,
  },
  오지승: {
    role: Roles.VisualMaster,
    isDirector: false,
  },
  장보람: {
    role: Roles.Moderator,
    isDirector: false,
  },
  김석환: {
    role: Roles.Moderator,
    isDirector: false,
  },
  유민주: {
    role: Roles.Moderator,
    isDirector: false,
  },
  고민경: {
    role: Roles.Moderator,
    isDirector: false,
  },
  김민우: {
    role: Roles.Moderator,
    isDirector: false,
  },
};
