export interface FilterItemType {
  name: string;
  url: string;
}

export interface FilterProps {
  /**
   * 필터 데이터 기입
   * */
  filterList: {
    title: string;
    linkList: FilterItemType[];
  }[];
  /**
   * 필터링 결과에 따라 이동할 기본 URL 경로
   * */
  baseUrl?: string;
  /**
   * true일 경우 baseUrl이 '/admin'으로 시작
   * */
  isAdmin?: boolean;
  /**
   * true일 경우 FilterText와 ClearFilters 사라짐
   * */
  isMyPage?: boolean;
}
