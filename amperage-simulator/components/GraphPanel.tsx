import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { GraphDataPoint } from "../types";

interface GraphPanelProps {
  t: (key: string) => string;
  data: GraphDataPoint[];
}

export const GraphPanel: React.FC<GraphPanelProps> = ({ t, data }) => {
  return (
    <div className="w-full h-full flex flex-col gap-8">
      <h2 className="text-xl font-bold text-center text-cyan-400">
        {t("graphsHeader")}
      </h2>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-center mb-2">
          {t("ivGraph")}
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 15, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="voltage" unit=" V" stroke="#A0AEC0" />
            <YAxis unit=" A" stroke="#A0AEC0" domain={[0, "dataMax + 0.1"]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2D3748",
                border: "1px solid #4A5568",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="current"
              name={t("paramCurrent")}
              stroke="#38B2AC"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-center mb-2">
          {t("pvGraph")}
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="voltage" unit=" V" stroke="#A0AEC0" />
            <YAxis unit=" Вт" stroke="#A0AEC0" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2D3748",
                border: "1px solid #4A5568",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="power"
              name={t("paramPower")}
              stroke="#F6E05E"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
