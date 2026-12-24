import React from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "#test/utils/user";
import { AuthLinks, PlatformLogin } from "#components/elements";
import { mockRouter } from "#test/mocks/navigation";

// ? Google's popup and the auth hook are faked, so no request leaves the test
const mockGoogleLogin = jest.fn();
const mockOnGoogleLogin = jest.fn();
let mockGoogleOptions: any;

jest.mock("@react-oauth/google", () => ({
  useGoogleLogin: (options: any) => {
    mockGoogleOptions = options;
    return mockGoogleLogin;
  },
}));

jest.mock("#/hooks", () => ({
  useAuth: () => ({
    onGoogleLogin: mockOnGoogleLogin,
    postAuthResponse: { isLoading: false },
  }),
}));

const mockNotify = jest.fn();

jest.mock("#/components/general", () => ({
  useNotify: () => ({ Notify: mockNotify }),
}));

describe("AuthLinks", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ! Each footer link should route to its page
  it.each([
    ["Terms and condition", "/terms-and-conditions"],
    ["Support", "/contact-us"],
    ["Privacy Policy", "/privacy-policy"],
  ])("opens %s", async (label, path) => {
    render(<AuthLinks />);

    await userEvent.click(screen.getByText(label));

    expect(mockRouter.push).toHaveBeenCalledWith(path);
  });
});

describe("PlatformLogin", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID = "test-client-id";
  });

  afterAll(() => {
    delete process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  });

  it("offers Google sign in", () => {
    render(<PlatformLogin />);

    expect(screen.getByText("Google")).toBeInTheDocument();
  });

  // ! Google returns a one-time code, which goes to the backend
  it("opens Google's popup and sends the code it returns", async () => {
    render(<PlatformLogin />);

    await userEvent.click(screen.getByRole("button", { name: /google/i }));
    expect(mockGoogleLogin).toHaveBeenCalled();
    expect(mockGoogleOptions.flow).toBe("auth-code");

    mockGoogleOptions.onSuccess({ code: "google-code" });
    expect(mockOnGoogleLogin).toHaveBeenCalledWith("google-code");
  });

  // ! Without a client ID the page must not crash; the button explains instead
  it("explains when Google sign-in is not set up", async () => {
    delete process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    render(<PlatformLogin />);

    await userEvent.click(screen.getByRole("button", { name: /google/i }));
    expect(mockGoogleLogin).not.toHaveBeenCalled();
    expect(mockNotify).toHaveBeenCalledWith(
      "Google sign-in is not available right now",
      false,
    );
  });
});
