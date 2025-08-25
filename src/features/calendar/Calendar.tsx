import { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useAppStore } from '../../stores/appStore';
import { TimeBlock } from '../../lib/types';
import { AddTimeBlockModal } from './AddTimeBlockModal';

export function Calendar() {
  const { timeBlocks, addTimeBlock, updateTimeBlock, tasks } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState<{ start: string; end: string } | null>(null);

  const events = timeBlocks.map(block => ({
    id: block.id,
    title: block.title || 'Focus Session',
    start: block.start,
    end: block.end,
    taskId: block.taskId,
    // Add color based on task project or a default for focus sessions
    backgroundColor: block.taskId ? tasks.find(t => t.id === block.taskId)?.project === 'Work' ? '#2563EB' : '#10B981' : '#6B7280',
    borderColor: block.taskId ? tasks.find(t => t.id === block.taskId)?.project === 'Work' ? '#2563EB' : '#10B981' : '#6B7280',
  }));

  const handleSelect = (selectInfo: any) => {
    setSelectedTimeRange({ start: selectInfo.startStr, end: selectInfo.endStr });
    setIsModalOpen(true);
    selectInfo.view.calendar.unselect(); // clear date selection
  };

  const handleEventChange = (changeInfo: any) => {
    const { event } = changeInfo;
    const updatedBlock: TimeBlock = {
      id: event.id,
      title: event.title,
      start: event.start.toISOString(),
      end: event.end.toISOString(),
      taskId: event.extendedProps.taskId,
    };
    updateTimeBlock(updatedBlock);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedTimeRange(null);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-md">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay'
        }}
        events={events}
        editable={true}
        selectable={true}
        selectMirror={true}
        dayMaxEvents={true}
        select={handleSelect}
        eventChange={handleEventChange}
      />
      {isModalOpen && selectedTimeRange && (
        <AddTimeBlockModal
          start={selectedTimeRange.start}
          end={selectedTimeRange.end}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}