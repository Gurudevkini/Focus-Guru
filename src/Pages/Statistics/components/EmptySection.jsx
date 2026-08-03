import React from 'react';
import { Empty, ConfigProvider, theme } from 'antd';
const EmptySection = ({ description = "No Data Available" }) => (
  <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
    <div className="w-full h-full min-h-[200px] flex items-center justify-center">
      <Empty description={<span className="text-white/50">{description}</span>} image={Empty.PRESENTED_IMAGE_SIMPLE} />
    </div>
  </ConfigProvider>
);
export default EmptySection;
