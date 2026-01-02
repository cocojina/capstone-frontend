import { useDispatch, useSelector } from "react-redux";
import {
  useGetBadgeQuery,
  useGetUserInfoQuery,
} from "../../services/userSlice/userSlice";
import { selectUser, setUser } from "../../services/userSlice/userTokenSlice";
import {
  useCheckBookmarkQuery,
  useGetBookMarksQuery,
} from "../../services/bookMarkSlice/bookMarkSlice";

const useMypageLogic = () => {
  const { accessToken } = useSelector(selectUser);

  const skipQuery = !accessToken;

  const { data } = useGetUserInfoQuery(accessToken, {
    skip: skipQuery,
    refetchOnMountOrArgChange: true,
  });

  const { data: getBookMarkData } = useGetBookMarksQuery(accessToken, {
    skip: skipQuery,
    refetchOnMountOrArgChange: true,
  });
  const { data: getBadgeData } = useGetBadgeQuery(accessToken, {
    skip: skipQuery,
    refetchOnMountOrArgChange: true,
  });
  return { data, getBookMarkData, getBadgeData };
};

export default useMypageLogic;
