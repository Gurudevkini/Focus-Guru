import React from 'react';
import { Table } from 'antd';
import SessionStatusBadge from './SessionStatusBadge';

const SessionHistoryTable = ({ data, pagination, onChange }) => {
  const columns = [
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (text) => <span className="text-white/80">{text}</span>,
    },
    {
      title: 'Time',
      key: 'time',
      render: (_, record) => (
        <span className="text-white/60">
          {record.startTime} - {record.endTime}
        </span>
      ),
    },
    {
      title: 'Duration',
      dataIndex: 'duration',
      key: 'duration',
      render: (text) => <span className="text-white/80 font-medium">{text}</span>,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (text) => <span className="text-white/80">{text}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <SessionStatusBadge status={status} />,
    },
    {
      title: 'Focus Score',
      dataIndex: 'focusScore',
      key: 'focusScore',
      render: (score) => (
        <span className={`font-bold ${score >= 80 ? 'text-emerald-400' : score >= 50 ? 'text-orange-400' : 'text-red-400'}`}>
          {score}%
        </span>
      ),
    },
    {
      title: 'Device',
      dataIndex: 'device',
      key: 'device',
      render: (text) => <span className="text-white/40 text-xs">{text}</span>,
    }
  ];

  return (
    <div className="overflow-x-auto w-full">
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={{
          ...pagination,
          showSizeChanger: true,
          pageSizeOptions: ['10', '20', '50'],
          className: 'custom-ant-pagination',
        }}
        onChange={onChange}
        className="custom-ant-table"
        rowClassName={() => 'hover:bg-white/[0.02] transition-colors'}
      />
    </div>
  );
};

export default React.memo(SessionHistoryTable);
