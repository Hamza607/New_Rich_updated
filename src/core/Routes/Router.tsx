import { Route, Routes } from "react-router-dom";
import Login from "../../screens/AuthenticationScreen/Login";
import ForgetPasswordForm from "../../screens/AuthenticationScreen/ForgetPassword";
import ResetPassword from "../../screens/AuthenticationScreen/ResetPassword";
import SignUpForm from "../../screens/AuthenticationScreen/SignUpForm";
import Home from "../../screens/Home/Home";
import ForYou from "../../screens/ForYou/ForYou";
import Setting from "../../screens/Setting/Setting";
import { ROUTES } from "../../constant/routes";
import Notification from "../../screens/Notification/Notification";
import Profile from "../../screens/Profile/Profile";
import UserProfile from "../../screens/UserProfile/UserProfile";
import Bookmark from "../../screens/Bookmark/Bookmark";
import Subscription from "../../screens/Subscription/Subscription";
import UserPanel from "../../screens/UserPanel/UserPanel";
import CreatorPanel from "../../screens/CreatorPanel/CreatorPanel";
import Messages from "../../screens/Messages/Messages";
import LiveStream from "../../screens/LiveStream/LiveStream";
import CreateCourse from "../../screens/CreateCourse/CreateCourse";
import MySubscriptions from "../../screens/MySubscriptions/MySubscriptions";
import PrivateRoute from "./components/ProtectedRoutes";
import PublicRoute from "./components/PublicRoutes";
import BecomeCreator from "../../screens/Setting/BecomeCreator";
import MainAuthContainer from "../../modules/Authentication/containers/MainAuthContainer";
import AffiliateProgram from "../../screens/AffiliateProgram/AffiliateProgram";
import SplashPage from "../../screens/SplashPage/SplashPage";
// import ConnectMvp from "../../screens/ConnectMvp/ConnectMvp";

export default function Router() {
  return (
    <>
      <Routes>
        {/* <Route
          path={ROUTES.AUTH.LOGIN}
          element={currentUser ? <Home /> : <Login />}
        />
        <Route
          path={ROUTES.AUTH.FORGET_PASSWORD}
          element={currentUser ? <Home /> : <ForgetPasswordForm />}
        />
        <Route
          path={ROUTES.AUTH.RESET_PASSWORD}
          element={currentUser ? <Home /> : <ResetPassword />}
        />
        <Route
          path={ROUTES.AUTH.CREATE_ACCOUNT}
          element={currentUser ? <Home /> : <SignUpForm />}
        /> */}
        <Route element={<MainAuthContainer />}>
          <Route
            path={ROUTES.AUTH.LOGIN}
            element={<PublicRoute element={<Login />} />}
          />
          <Route
            path={ROUTES.AUTH.FORGET_PASSWORD}
            element={<PublicRoute element={<ForgetPasswordForm />} />}
          />
          <Route
            path={ROUTES.AUTH.RESET_PASSWORD}
            element={<PublicRoute element={<ResetPassword />} />}
          />
          <Route
            path={ROUTES.AUTH.CREATE_ACCOUNT}
            element={<PublicRoute element={<SignUpForm />} />}
          />
          {/* <Route
            path={ROUTES.AUTH.CONNECT_MVP}
            element={<PublicRoute element={<ConnectMvp />} />}
          />
          <Route
            path={ROUTES.AUTH.CONNECT_MVP_COURSE}
            element={<PublicRoute element={<ConnectMvp />} />}
          /> */}
        </Route>
        <Route
          path={ROUTES.SPLASHPAGE}
          element={<PublicRoute element={<SplashPage />} />}
        />
        <Route
          // path={ROUTES.HOME}
          path={ROUTES.HOME}
          element={<PrivateRoute element={<Home />} />}
        />
        <Route
          path={ROUTES.FORYOU}
          element={<PrivateRoute element={<ForYou />} />}
        />
        <Route
          path={ROUTES.SETTINGS}
          element={<PrivateRoute element={<Setting />} />}
        />
        <Route
          path={ROUTES.NOTIFICATION}
          element={<PrivateRoute element={<Notification />} />}
        />
        <Route
          path={ROUTES.BECOMECREATOR}
          element={<PrivateRoute element={<BecomeCreator />} />}
        />
        <Route
          path={ROUTES.PROFILE}
          element={<PrivateRoute element={<Profile />} />}
        />
        <Route
          path={ROUTES.PROFILEID}
          element={<PrivateRoute element={<Profile />} />}
        />
        <Route
          path={ROUTES.USERPROFILE}
          element={<PrivateRoute element={<UserProfile />} />}
        />
        <Route
          path={ROUTES.BOOKMARK}
          element={<PrivateRoute element={<Bookmark />} />}
        />
        <Route
          path={ROUTES.SUBSCRIPTION}
          element={<PrivateRoute element={<Subscription />} />}
        />
        <Route
          path={ROUTES.USERPANEL}
          element={<PrivateRoute element={<UserPanel />} />}
        />
        <Route
          path={ROUTES.CREATORPANEL}
          element={<PrivateRoute element={<CreatorPanel />} />}
        />
        <Route
          path={ROUTES.AFFILIATE}
          element={<PrivateRoute element={<AffiliateProgram />} />}
        />
        <Route
          path={ROUTES.MESSAGES}
          element={<PrivateRoute element={<Messages />} />}
        />
        <Route
          path={ROUTES.LIVESTREAM}
          element={<PrivateRoute element={<LiveStream />} />}
        />
        <Route
          path={ROUTES.CREATECOURSE}
          element={<PrivateRoute element={<CreateCourse />} />}
        />
        <Route
          path={ROUTES.MYSUBSCRIPTIONS}
          element={<PrivateRoute element={<MySubscriptions />} />}
        />
      </Routes>
    </>
  );
}
