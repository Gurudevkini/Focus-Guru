import React from 'react';
import { Skeleton, ConfigProvider, theme } from 'antd';
const LoadingSkeleton = ({ active = true, paragraph = { rows: 4 } }) => (
  <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
    <div className="w-full h-full min-h-[150px]">
      <Skeleton active={active} paragraph={paragraph} />
    </div>
  </ConfigProvider>
);
export default LoadingSkeleton;
