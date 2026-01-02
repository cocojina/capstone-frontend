import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FilterItemType, FilterProps } from "./types";
import { Heading } from "../text/Text";
import {
  FilterBox,
  FilterList,
  FilterListContainer,
  FilterText,
  FilterTop,
  ClearFilters,
  FilterContent,
  RightIcon,
} from "./styled";

export default function Filter({
  filterList,
  baseUrl,
  isAdmin,
  isMyPage = false,
}: FilterProps) {
  const [selectedItems, setSelectedItems] = useState<{
    [key: string]: FilterItemType;
  }>({});

  const navigate = useNavigate();

  const location = useLocation();

  const base = isAdmin ? `/admin/${baseUrl}` : `/${baseUrl}`;

  useEffect(() => {
    const urlParts = location.pathname.split("/").pop()?.split("-");

    if (urlParts) {
      const selected = filterList.reduce((acc, filter, index) => {
        const urlPart = urlParts[index];

        if (urlPart && urlPart !== "ALL") {
          const matchingItem = filter.linkList.find(
            (itemUrl) => itemUrl.url.toUpperCase() === urlPart
          );

          if (matchingItem) {
            acc[filter.title] = matchingItem;
          }
        }

        return acc;
      }, {} as { [key: string]: FilterItemType });
      setSelectedItems(selected);
    }
  }, [filterList, location]);

  const createNewUrl = (items: { [key: string]: FilterItemType }) => {
    const urlParts = filterList
      .map((filter) => items[filter.title]?.url.toUpperCase() || "ALL")
      .join("-");
    return `${base}/${urlParts}`;
  };

  const handleItemClick = (title: string, item: FilterItemType) => {
    setSelectedItems((prevState) => {
      // 이미 선택된 아이템인지 확인
      if (prevState[title] && prevState[title].name === item.name) {
        // 선택된 아이템이 다시 클릭된 경우: 아이템을 제거
        const { [title]: removedItem, ...rest } = prevState;

        const url = createNewUrl(rest);

        Promise.resolve().then(() => navigate(url));

        return rest;
      }
      // 새로운 아이템이 클릭된 경우: 아이템을 추가
      const updatedItems = { ...prevState, [title]: item };

      const url = createNewUrl(updatedItems);

      Promise.resolve().then(() => navigate(url));

      return updatedItems;
    });
  };

  const handleClearFilters = () => {
    setSelectedItems({});
    navigate(`${base}/ALL`);
  };

  return (
    <FilterBox isMyPage={isMyPage}>
      <FilterTop>
        <FilterText isMyPage={isMyPage}>Filter</FilterText>
        <ClearFilters isMyPage={isMyPage} onClick={handleClearFilters}>
          Clear filters
        </ClearFilters>
      </FilterTop>
      <FilterListContainer>
        {filterList.map((list) => (
          <FilterList key={list.title}>
            <Heading>{list.title}</Heading>
            {list.linkList.map((item: FilterItemType) => (
              <FilterContent
                key={item.name}
                onClick={() => handleItemClick(list.title, item)}
                $isSelected={item === selectedItems[list.title]}
              >
                {item === selectedItems[list.title] ? (
                  <RightIcon />
                ) : (
                  <RightIcon />
                )}
                {item.name}
              </FilterContent>
            ))}
          </FilterList>
        ))}
      </FilterListContainer>
    </FilterBox>
  );
}
