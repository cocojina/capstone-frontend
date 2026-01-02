export interface ListItemProps {
  // 공용
  /**
   * Recruitment Primary Key 값 입니다.
   */
  id: number;

  /**
   * Answer Primary Key 값 입니다.
   */
  aid?: number;

  /**
   * 레이아웃을 선택합니다.
   */
  type?: "default" | "user";

  /**
   * 제목입니다.
   */
  title: string;
  /**
   * 작성자
   */
  username: string;
  /**
   * 요리 사진 입니다.(썸네일)
   */
  thumbnailUrl: string | null;
  /**
   * 파트(프론트엔트-FRONTEND | 벡엔드-BACKEND | 디자인-DESIGN)를 선택합니다.
   */
  part?: "BACKEND" | "FRONTEND" | "DESIGN";

  /**
   * 직업(운영진(ADMIN) | 아기사자(LION))을 선택합니다.
   */
  job?: "ADMIN" | "LION";

  /**
   * `type = default` 일때만 적용되는 데이터입니다.
   *
   * 시작 날짜입니다.
   */
  createDate: string;

  /**
   * `type = default` 일때만 적용되는 데이터입니다.
   *
   * 끝 날짜 입니다.
   */
  endDate?: string;

  /**
   * Kebab 컴포넌트를 보여줄지를 선택합니다.
   */
  isShowKebab?: boolean;

  /**
   *  해당 컴포넌트를 클릭했을 때 실행되는 메소드입니다.
   */
  onClickListItem?: () => void;

  /**
   * 해당 컴포넌트를 클릭했을 때 이동되는 URL입니다.
   */
  moveTo?: string;

  /**
   * Kebab 컴포넌트에서 위쪽 버튼을 클릭했을 때 실행되는 메소드입니다.
   */
  onClickTopBtnOfKebab?: () => void;

  /**
   *  Kebab 컴포넌트에서 아래 버튼을 클릭했을 때 실행되는 메소드입니다.
   */
  onClickBottomBtnOfKebab?: () => void;

  /**
   * Kebab 컴포넌트 외에 다양한 컴포넌트를 적용시킬 수 있습니다.
   */
  otherComponents?: React.ReactNode | "string";

  /**
   * `type = user` 일때만 적용되는 데이터 입니다..
   * 사용자 Primary Key 입니다.
   */
  userId?: string;

  /**
   * `type = user` 일때만 적용되는 데이터 입니다.
   * 사용자의 부서 정보 입니다.
   */
  department?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 해당 컴포넌트의 뱃지의 텍스트 입니다.
   */
  badgeText?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 사용자의 전공 정보 입니다.
   */
  major?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 사용자의 전화번호 정보 입니다.
   */
  phone?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다.
   * 사용자의 이름 정보 입니다.
   */
  name?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 사용자의 이메일 정보 입니다.
   */
  email?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 사용자의 학번 정보 입니다.
   */
  studentId?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 사용자의 합불 여부 입니다.
   */
  passState?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 사용자의 메일 전송 여부 입니다.
   */
  mailState?: string;

  /**
   * `type = user`일때만 적용되는 데이터 입니다..
   *
   * 사용자의 답변 여부 입니다.
   */
  answers?: string;
}

export interface JobItemType extends ListItemProps {
  /**
   * 상세 페이지에서 사용되는 데이터입니다.
   * 담당 업무
   */
  activities?: string;

  /**
   * 상세 페이지에서 사용되는 데이터입니다.
   * 필요 역량
   */
  competencies?: string;

  /**
   * 상세 페이지에서 사용되는 데이터입니다.
   * 전형 절차
   */
  process?: string;

  /**
   * 상세 페이지에서 사용되는 데이터입니다.
   * 우대사항
   */
  treatment?: string;

  /**
   * 상세 페이지에서 사용되는 데이터입니다.
   * 소개
   */
  introduction?: string;

  /**
   * 상세 페이지에서 질문 리스트로 사용되는 데이터입니다.
   *  */
  questions?: {
    /**
     * 질문 Task의 primary key입니다.
     */
    qid: number;
    /**
     * 질문하고자 하는 내용의 제목입니다.
     */
    title: string;
    /**
     * textArea의 placeholder로 사용되는 데이터입니다.
     */
    content: string;
    /**
     * textArea의 최소 길이입니다.
     */
    minLen: number;
    /**
     * textArea의 최대 길이입니다.
     */
    maxLen: number;
  }[];
}

export interface ListItemArrayInterface {
  listItemArray?: ListItemProps[];
}

export type ListItemArrayType = ListItemProps[];

// Stlye Component Type
export interface ListItemDivType {
  bgColor?: string;
}
