import { useState } from "react";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    {
      id: 1,
      title: "TAB 1",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla venenatis ante augue. Phasellus volutpat neque ac dui mattis vulputate. Etiam consequat aliquam cursus.",
    },
    {
      id: 2,
      title: "TAB 2",
      content:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nemo enim ipsam voluptatem quia voluptas sit aspernatur.",
    },
    {
      id: 3,
      title: "TAB 3",
      content:
        "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.",
    },
    {
      id: 4,
      title: "TAB 4",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris vitae velit molestie, volutpat augue ut, finibus sem. Integer commodo tortor ut nisi luctus viverra.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-blue-600 text-white">
      
      <header className="p-6 border-b border-blue-400">
        <h1 className="text-2xl md:text-3xl font-semibold">
          Tabs Component with React
        </h1>
      </header>

      <nav className="flex flex-wrap border-b border-blue-400 bg-blue-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 text-center py-3 text-sm sm:text-base font-medium transition-colors duration-300 ${
              activeTab === tab.id
                ? "bg-blue-500 text-white border-b-4 border-white"
                : "text-blue-200 hover:bg-blue-500 hover:text-white"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </nav>

      <main className="flex-grow bg-blue-500 p-6 sm:p-10">
        <h2 className="text-lg md:text-xl font-semibold mb-2">
          Content {activeTab}
        </h2>
        <p className="text-blue-100 leading-relaxed text-sm sm:text-base max-w-4xl">
          {tabs.find((tab) => tab.id === activeTab)?.content}
        </p>
      </main>

    </div>
  );
};

export default Tabs;
