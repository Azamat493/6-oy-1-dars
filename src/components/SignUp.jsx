import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Checkbox,
  Row,
  Col,
  Divider,
  message,
} from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import Group41 from "../assets/images/Group41.png";
const SignUp = () => {
  const [form] = Form.useForm();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const onFinish = (values) => {
    console.log("Received values of form: ", values);
    message.success("Account created successfully!");
  };

  const handleLoginRedirect = () => {
    message.info("Redirecting to login page...");
  };

  const handleSocialSignUp = (provider) => {
    message.info(`Signing up with ${provider}...`);
  };

  return (
    <div className="flex min-h-screen max-w-[1440px] m-auto w-full bg-white">
      <div className="hidden lg:flex w-1/2 items-center justify-center p-8">
        <div className="relative w-full max-w-lg">
          <img src={Group41} alt="" />
        </div>
      </div>

      <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center">
        <div className="mb-12 flex justify-end">
          <div className="flex items-center">
            <svg
              width="34"
              height="43"
              viewBox="0 0 34 43"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.90036 3.85577C10.3863 -0.084084 17.084 -1.02412 22.5998 1.12552C30.5003 3.95945 35.0691 13.3391 32.878 21.3501C31.9172 24.6817 30.051 27.64 28.2608 30.5777C26.6295 27.7714 24.3278 25.442 21.487 23.8592C23.7887 21.4469 25.3439 17.8457 23.761 14.6247C21.8671 9.53745 14.4021 8.04445 10.8701 12.2746C7.55233 15.5371 8.51311 20.8732 11.5751 23.949C8.7412 25.3245 6.57774 27.6677 5.25063 30.5085C2.09875 26.5894 -0.424145 21.7648 0.0596964 16.5808C-0.202961 11.6871 2.30611 7.04221 5.90036 3.85577Z"
                fill="#515DEF"
              />
              <path
                d="M11.4097 38.2014C12.4396 33.4736 13.0962 28.6767 14.057 23.935C15.6882 23.9419 17.3125 23.9419 18.9438 23.9419C19.946 28.649 20.6649 33.4114 21.6187 38.1323C19.9598 39.6461 18.6396 41.927 16.5177 42.6943C14.4302 41.8856 13.0962 39.6599 11.4097 38.2014Z"
                fill="#515DEF"
              />
            </svg>
            <span className="ml-2 font-bold text-[35px] leading-[150%] tracking-[-0.01em] text-[#313131] font-third-family">
              Your Logo
            </span>
          </div>
        </div>

        <h1 className="font-bold text-[35px] leading-[150%] tracking-[-0.01em] text-[#313131] font-third-family mb-2">
          Sign up
        </h1>
        <p className="text-gray-600 mb-8">
          Let's get you all set up so you can access your personal account.
        </p>

        {/* Form */}
        <Form
          form={form}
          name="signup"
          onFinish={onFinish}
          layout="vertical"
          className="space-y-6"
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="firstName"
                rules={[
                  { required: true, message: "Please input your first name!" },
                ]}
              >
                <Input placeholder="John" size="large" className="rounded-md" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="lastName"
                rules={[
                  { required: true, message: "Please input your last name!" },
                ]}
              >
                <Input placeholder="Doe" size="large" className="rounded-md" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="email"
                rules={[
                  { required: true, message: "Please input your email!" },
                  { type: "email", message: "Please enter a valid email!" },
                ]}
              >
                <Input
                  placeholder="john.doe@gmail.com"
                  size="large"
                  className="rounded-md"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="phoneNumber"
                rules={[
                  {
                    required: true,
                    message: "Please input your phone number!",
                  },
                ]}
              >
                <Input
                  placeholder="+1 (555) 123-4567"
                  size="large"
                  className="rounded-md"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: "Please input your password!" },
              { min: 8, message: "Password must be at least 8 characters!" },
            ]}
          >
            <Input.Password
              placeholder="••••••••••••••••••"
              size="large"
              className="rounded-md"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error(
                      "The two passwords that you entered do not match!"
                    )
                  );
                },
              }),
            ]}
          >
            <Input.Password
              placeholder="••••••••••••••••••"
              size="large"
              className="rounded-md"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>

          <Form.Item
            name="agreement"
            valuePropName="checked"
            rules={[
              {
                required: true,
                message: "You must agree to the Terms and Privacy Policies!",
              },
            ]}
          >
            <Checkbox>
              I agree to all the{" "}
              <Button
                type="link"
                className="text-red-500! hover:text-red-700! p-0"
              >
                Terms
              </Button>{" "}
              and{" "}
              <Button
                type="link"
                className="text-red-500! hover:text-red-700! p-0"
              >
                Privacy Policies
              </Button>
            </Checkbox>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full rounded-md bg-[#515def]! hover:bg-blue-700!"
            >
              Create account
            </Button>
          </Form.Item>

          <div className="text-center text-gray-600 mb-6">
            Already have an account?{" "}
            <Button
              type="link"
              onClick={handleLoginRedirect}
              className="text-red-500! hover:text-red-700!"
            >
              <a href="/">Login</a>
            </Button>
          </div>

          <Divider className="my-8">Or Sign up with</Divider>

          <div className="flex flex-col items-center mt-6 w-full">
            <div className="flex flex-wrap justify-center gap-4 max-w-[648px] w-full">
              <Button
                icon={
                  <span className="">
                    <svg
                      width="160"
                      height="56"
                      viewBox="0 0 160 56"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="159"
                        height="55"
                        rx="3.5"
                        stroke="#515DEF"
                      />
                      <path
                        d="M92 28.0733C92 21.4055 86.6274 16 80 16C73.3726 16 68 21.4054 68 28.0733C68 34.0994 72.3882 39.0943 78.125 40V31.5633H75.0781V28.0733H78.125V25.4134C78.125 22.3875 79.9166 20.7161 82.6575 20.7161C83.9705 20.7161 85.3438 20.952 85.3438 20.952V23.9231H83.8306C82.3398 23.9231 81.875 24.8538 81.875 25.8086V28.0733H85.2031L84.6711 31.5633H81.875V40C87.6117 39.0943 92 34.0995 92 28.0733Z"
                        fill="#1877F2"
                      />
                    </svg>
                  </span>
                }
                size="large"
                className="flex-1 min-w-[160px] max-w-[160px] border border-gray-300 rounded-md hover:border-blue-500"
                onClick={() => handleSocialSignUp("Facebook")}
              />

              <Button
                icon={
                  <span className="text-red-500">
                    <svg
                      width="160"
                      height="56"
                      viewBox="0 0 160 56"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="159"
                        height="55"
                        rx="3.5"
                        stroke="#515DEF"
                      />
                      <path
                        d="M89.8055 26.0415H89V26H80V30H85.6515C84.827 32.3285 82.6115 34 80 34C76.6865 34 74 31.3135 74 28C74 24.6865 76.6865 22 80 22C81.5295 22 82.921 22.577 83.9805 23.5195L86.809 20.691C85.023 19.0265 82.634 18 80 18C74.4775 18 70 22.4775 70 28C70 33.5225 74.4775 38 80 38C85.5225 38 90 33.5225 90 28C90 27.3295 89.931 26.675 89.8055 26.0415Z"
                        fill="#FFC107"
                      />
                      <path
                        d="M71.1531 23.3455L74.4386 25.755C75.3276 23.554 77.4806 22 80.0001 22C81.5296 22 82.9211 22.577 83.9806 23.5195L86.8091 20.691C85.0231 19.0265 82.6341 18 80.0001 18C76.1591 18 72.8281 20.1685 71.1531 23.3455Z"
                        fill="#FF3D00"
                      />
                      <path
                        d="M79.9999 38C82.5829 38 84.9299 37.0115 86.7044 35.404L83.6094 32.785C82.5717 33.5742 81.3036 34.001 79.9999 34C77.3989 34 75.1904 32.3415 74.3584 30.027L71.0974 32.5395C72.7524 35.778 76.1134 38 79.9999 38Z"
                        fill="#4CAF50"
                      />
                      <path
                        d="M89.8055 26.0415H89V26H80V30H85.6515C85.2571 31.1082 84.5467 32.0766 83.608 32.7855L83.6095 32.7845L86.7045 35.4035C86.4855 35.6025 90 33 90 28C90 27.3295 89.931 26.675 89.8055 26.0415Z"
                        fill="#1976D2"
                      />
                    </svg>
                  </span>
                }
                size="large"
                className="flex-1 min-w-[160px] max-w-[160px] border border-gray-300 rounded-md hover:border-blue-500"
                onClick={() => handleSocialSignUp("Google")}
              />

              <Button
                icon={
                  <span className="text-black">
                    <svg
                      width="160"
                      height="56"
                      viewBox="0 0 160 56"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="159"
                        height="55"
                        rx="3.5"
                        stroke="#515DEF"
                      />
                      <path
                        d="M85.5172 28.5555C85.5078 26.957 86.232 25.7523 87.6945 24.8641C86.8766 23.6922 85.6391 23.0477 84.0078 22.9234C82.4633 22.8016 80.7734 23.8234 80.1547 23.8234C79.5008 23.8234 78.0055 22.9656 76.8289 22.9656C74.4008 23.0031 71.8203 24.9016 71.8203 28.7641C71.8203 29.9055 72.0289 31.0844 72.4461 32.2984C73.0039 33.8969 75.0148 37.8133 77.1125 37.75C78.2094 37.7242 78.9852 36.9719 80.4125 36.9719C81.7977 36.9719 82.5148 37.75 83.7383 37.75C85.8547 37.7195 87.6734 34.1594 88.2031 32.5563C85.3648 31.218 85.5172 28.6375 85.5172 28.5555ZM83.0539 21.407C84.2422 19.9961 84.1344 18.7117 84.0992 18.25C83.0492 18.3109 81.8352 18.9648 81.1437 19.7688C80.382 20.6313 79.9344 21.6977 80.0305 22.9C81.1648 22.9867 82.2008 22.4031 83.0539 21.407Z"
                        fill="#313131"
                      />
                    </svg>
                  </span>
                }
                size="large"
                className="flex-1 min-w-[160px] max-w-[160px] border border-gray-300 rounded-md hover:border-blue-500"
                onClick={() => handleSocialSignUp("Apple")}
              />
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default SignUp;
