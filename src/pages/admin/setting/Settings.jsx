// Settings.jsx
import React, { useState } from "react";
import {
  Row,
  Col,
  Card,
  Form,
  Input,
  Button,
  InputNumber,
  message,
  Upload,
} from "antd";
import { SaveOutlined, UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import { useApp } from "../../../context/AppContext";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const { token, API_BASE_URL } = useApp();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [logo, setLogo] = useState(null);

  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const handleSave = async (values) => {
    if (!token) {
      return messageApi.error("Authentication required");
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", values.name);
      formData.append("address", values.address);
      formData.append("state", values.state);
      formData.append("city", values.city);
      formData.append("email", values.email || "");
      formData.append("phone", values.phone || "");
      formData.append(
        "pinDurationTerms",
        values.pinDurationTerms || 1
      );
      formData.append(
        "pinPriceNaira",
        values.pinPriceNaira || 3000
      );
      formData.append(
        "autoPromoteDelayDays",
        values.autoPromoteDelayDays || 21
      );

      if (logo) {
        formData.append("logo", logo);
      }

      await axios.post(
        `${API_BASE_URL}/api/school/setup`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      messageApi.success("School settings saved successfully");

      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 1500);

    } catch (error) {
      console.log(error);

      messageApi.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to save settings"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {contextHolder}

      <Row justify="center">
        <Col xs={24} lg={18}>
          <Card title="School Setup">
            <Form layout="vertical" form={form} onFinish={handleSave}>
              
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="School Name"
                    name="name"
                    rules={[
                      {
                        required: true,
                        message: "School name is required",
                      },
                    ]}
                  >
                    <Input placeholder="Enter School Name" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item label="Email Address" name="email">
                    <Input placeholder="school@email.com" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="School Address"
                name="address"
                rules={[
                  {
                    required: true,
                    message: "Address is required",
                  },
                ]}
              >
                <Input.TextArea rows={3} />
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="State"
                    name="state"
                    rules={[
                      {
                        required: true,
                        message: "State is required",
                      },
                    ]}
                  >
                    <Input placeholder="Enter state" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="City"
                    name="city"
                    rules={[
                      {
                        required: true,
                        message: "City is required",
                      },
                    ]}
                  >
                    <Input placeholder="Enter city" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="Phone Number" name="phone">
                <Input placeholder="Enter phone number" />
              </Form.Item>

              {/* LOGO UPLOAD */}
              <Form.Item label="School Logo">
                <Upload
                  listType="picture-card"
                  maxCount={1}
                  beforeUpload={(file) => {
                    setLogo(file);
                    return false; // stop auto upload
                  }}
                  onRemove={() => setLogo(null)}
                >
                  <div>
                    <UploadOutlined />
                    <div style={{ marginTop: 8 }}>Upload Logo</div>
                  </div>
                </Upload>
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} md={8}>
                  <Form.Item
                    label="PIN Duration (Terms)"
                    name="pinDurationTerms"
                    initialValue={1}
                  >
                    <InputNumber min={1} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>

                <Col xs={24} md={8}>
                  <Form.Item
                    label="PIN Price (₦)"
                    name="pinPriceNaira"
                    initialValue={3000}
                  >
                    <InputNumber min={0} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>

                <Col xs={24} md={8}>
                  <Form.Item
                    label="Auto Promote Delay (Days)"
                    name="autoPromoteDelayDays"
                    initialValue={21}
                  >
                    <InputNumber min={1} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>

              <Button
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                loading={loading}
                size="large"
              >
                Save Settings
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Settings;