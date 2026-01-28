// Jest manual mock for react-router-dom
// This avoids resolution issues in the test environment while
// providing the minimal surface area needed by current tests.

import React from "react";

export const BrowserRouter = ({ children }) => <div>{children}</div>;

export const Link = ({ children, to, ...rest }) => (
  <a href={typeof to === "string" ? to : "#"} {...rest}>
    {children}
  </a>
);

export const Routes = ({ children }) => <div>{children}</div>;
export const Route = (props) => <div data-route={props.path || props.index}>{props.element}</div>;

export const useLocation = () => ({ pathname: "/", search: "", hash: "", state: null, key: "test" });
export const useNavigate = () => () => {};

export default {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
  useNavigate,
};

