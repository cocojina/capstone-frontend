import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ListDiv,
  ListItemBox,
  ListItemContents,
  ListItemDiv,
  ListItemLayout,
  ListItemTitle,
  Thumbnail,
} from "./styled";
import { Body1 } from "../text/Text";
import { ListItemProps } from "./types";
// import Kebab from "../kebab/Kebab";
import logoImg from "../../assets/Logo_white_color.png";
import BookmarkButton from "../bookMarkButton/BookMarkButton";
import LikeButton from "../likeButton/LikeButton";

export default function DefaultListItem({
  title = "라따뚜 레시피 제목",
  username = "라따뚜",
  job = "ADMIN",
  part = "BACKEND",
  endDate = "0000-00-00",
  createDate = "0000-00-00",
  id = 1,
  thumbnailUrl = null,
  isShowKebab = true,
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  onClickListItem = () => {},
  onClickTopBtnOfKebab,
  onClickBottomBtnOfKebab,
  otherComponents,
  moveTo,
}: ListItemProps) {
  const navigate = useNavigate();
  return (
    <Link to={`/recipe/${id}`}>
      {/* <ListItemLayout> */}
      <ListItemBox>
        <ListDiv>
          <ListItemTitle>{title}</ListItemTitle>
          <ListItemContents>
            <Body1>
              {/* 작성자 */}
              {username}
            </Body1>
            <ListItemDiv />
            <Body1>
              {/* 작성 날짜 */}
              {createDate}
            </Body1>
            <ListItemDiv />
            <div style={{ display: "flex", gap: "0.3rem" }}>
              <LikeButton recipeId={id} showCount={false} />
              <BookmarkButton recipeId={id} />
            </div>
          </ListItemContents>
        </ListDiv>
        <Thumbnail
          src={
            thumbnailUrl === null
              ? logoImg
              : `http://localhost:8080${thumbnailUrl}`
          }
          alt={title}
          isDefault={thumbnailUrl === null}
        />
      </ListItemBox>
      {/* </ListItemLayout> */}
    </Link>
  );
}
