import { useAppStore } from '../../stores/appStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function Analytics() {
  const { tasks, focusSessions, timeBlocks } = useAppStore();

  // Derived Metrics
  const completedTasks = tasks.filter(task => task.status === 'done').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const totalFocusTime = focusSessions.reduce((total, session) => total + session.durationMin, 0);

  const totalPlannedTime = tasks.reduce((total, task) => total + (task.estimateMin || 0), 0);
  const actualTimeBlocked = timeBlocks.reduce((total, block) => {
    const start = new Date(block.start);
    const end = new Date(block.end);
    return total + (end.getTime() - start.getTime()) / (1000 * 60); // minutes
  }, 0);

  const plannedVsActualData = [
    { name: 'Planned', minutes: totalPlannedTime },
    { name: 'Actual Blocked', minutes: actualTimeBlocked },
    { name: 'Actual Focused', minutes: totalFocusTime },
  ];

  const timeByTagData = tasks.reduce((acc, task) => {
    task.tags.forEach(tag => {
      const existing = acc.find(item => item.name === tag);
      if (existing) {
        existing.value += (task.estimateMin || 0);
      } else {
        acc.push({ name: tag, value: (task.estimateMin || 0) });
      }
    });
    return acc;
  }, [] as { name: string; value: number }[]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28DFF', '#FF6666'];

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-md">
      <h2 className="text-2xl font-bold mb-4">Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-input">
          <h3 className="text-lg font-bold">Completed Tasks</h3>
          <p className="text-3xl">{completedTasks} / {totalTasks}</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-input">
          <h3 className="text-lg font-bold">Completion Rate</h3>
          <p className="text-3xl">{completionRate.toFixed(1)}%</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-input md:col-span-2">
          <h3 className="text-lg font-bold mb-2">Planned vs Actual Time (minutes)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={plannedVsActualData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="minutes" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-input md:col-span-2">
          <h3 className="text-lg font-bold mb-2">Time by Tag (minutes)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={timeByTagData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {timeByTagData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}