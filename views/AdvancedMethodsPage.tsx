
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const AdvancedMethodsPage: React.FC = () => {
  const { theme } = useTheme();

  const Highlight = ({ children }: { children: React.ReactNode }) => (
    <span className={`font-bold ${theme === 'green' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{children}</span>
  );

  const MethodCard: React.FC<{ title: string, description: string, procedure: React.ReactNode, rate: React.ReactNode, imageSrc: string }> = 
  ({ title, description, procedure, rate, imageSrc }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden md:flex">
        <div className="md:w-1/3">
            <img src={imageSrc} alt={title} className="w-full h-48 md:h-full object-cover"/>
        </div>
        <div className="p-6 md:p-8 md:w-2/3">
            <h3 className={`text-2xl font-bold mb-2 ${theme === 'green' ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>{title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
            <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                <h4 className="font-semibold">Procedure:</h4>
                {procedure}
                <h4 className="font-semibold mt-4">Rate:</h4>
                {rate}
            </div>
        </div>
    </div>
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            <Highlight>Advanced</Highlight> Application Methods
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
            For large trees or specific situations where foliar spraying is not feasible, these methods provide effective nutrient delivery.
          </p>
        </div>

        <div className="space-y-12">
            <MethodCard
                title="Tugal Method (Flushing)"
                description="Ideal for trees where leaves are too high to spray (e.g., Pawpaw, Avocado, Mangoes)."
                imageSrc="https://images.unsplash.com/photo-1591851258242-75d710f81d1e?auto=format&fit=crop&w=400&q=80"
                procedure={
                    <ol className="list-decimal list-inside">
                        <li>Make four holes (~15cm deep) around the tree, about 25cm from the stem.</li>
                        <li>Prepare a mixture of D.I. Grow.</li>
                        <li>Pour an equal amount of the mixture into each of the 4 holes.</li>
                    </ol>
                }
                rate={
                     <p>Mix 400ml of D.I. Grow in 15 Liters of water. Use 1 liter of this mixture per tree (250ml per hole). Apply once every 30 days.</p>
                }
            />
            <MethodCard
                title="Injection Method"
                description="A specialized method used exclusively for Banana plants."
                imageSrc="https://images.unsplash.com/photo-1624641156641-58074640428a?auto=format&fit=crop&w=400&q=80"
                procedure={
                    <ol className="list-decimal list-inside">
                        <li>Use a syringe to draw 5ml of concentrated fertilizer.</li>
                        <li>Inject the banana stem about 1 meter from the ground at a 45° angle.</li>
                        <li>Press the plunger slowly while gradually removing the needle.</li>
                    </ol>
                }
                rate={
                    <>
                        <p><strong>Before flowering:</strong> Apply 5ml of concentrated D.I. Grow Green once every 30 days.</p>
                        <p><strong>During flowering/fruiting:</strong> Apply 5ml of concentrated D.I. Grow Red once every 30 days.</p>
                    </>
                }
            />
             <MethodCard
                title="Drilling Method"
                description="Used for large, hard-stemmed trees with a diameter of 30cm or more, such as palm trees."
                imageSrc="https://images.unsplash.com/photo-1602730101511-2098523a5e18?auto=format&fit=crop&w=400&q=80"
                procedure={
                    <ol className="list-decimal list-inside">
                        <li>Drill a hole about 1m from the ground at a 45° angle, roughly 1/3 of the stem's diameter deep.</li>
                        <li>Insert a PVC pipe into the hole.</li>
                        <li>Pour the D.I. Grow mixture into the pipe and cover it.</li>
                    </ol>
                }
                rate={
                     <p>Mix 750ml of D.I. Grow in 15 Liters of water and fill each PVC pipe. Apply once every 30 days.</p>
                }
            />
             <MethodCard
                title="Root Infusion Method"
                description="Another effective method for very tall trees whose leaves are not easily accessible."
                imageSrc="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=400&q=80"
                procedure={
                    <ol className="list-decimal list-inside">
                        <li>Carefully dig and find two healthy, young roots of the tree.</li>
                        <li>Cut the tips of the roots.</li>
                        <li>Immerse each root tip into a separate plastic bag containing the mixed D.I. Grow solution.</li>
                        <li>Tie the bags securely and cover them lightly with soil.</li>
                    </ol>
                }
                rate={
                     <p>Mix 50ml of D.I. Grow in 1 Liter of water for the infusion bags.</p>
                }
            />
        </div>

      </div>
    </div>
  );
};

export default AdvancedMethodsPage;
