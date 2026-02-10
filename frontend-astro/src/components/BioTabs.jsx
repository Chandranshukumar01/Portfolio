import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { useStore } from '@nanostores/react';
import { $fastScanMode } from '../store/fastScanStore';

const BioTabs = ({ bios }) => {
    const isFastScan = useStore($fastScanMode);

    if (isFastScan) {
        return (
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-4 border-teal-500 pl-4 bg-teal-50/30 dark:bg-teal-900/10 py-3 rounded-r-lg">
                &ldquo;{bios.integrator}&rdquo;
            </p>
        );
    }

    return (
        <Tabs defaultValue="integrator" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-4 bg-slate-100 dark:bg-slate-800">
                <TabsTrigger value="integrator" className="text-xs sm:text-sm">Hybrid View</TabsTrigger>
                <TabsTrigger value="technologist" className="text-xs sm:text-sm">Technical</TabsTrigger>
                <TabsTrigger value="strategist" className="text-xs sm:text-sm">Business</TabsTrigger>
            </TabsList>

            <TabsContent value="integrator" className="mt-0">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-4 border-indigo-500 pl-4 bg-indigo-50/30 dark:bg-indigo-900/10 py-3 rounded-r-lg">
                    &ldquo;{bios.integrator}&rdquo;
                </p>
            </TabsContent>

            <TabsContent value="technologist" className="mt-0">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-4 border-teal-500 pl-4 bg-teal-50/30 dark:bg-teal-900/10 py-3 rounded-r-lg">
                    &ldquo;{bios.technologist}&rdquo;
                </p>
            </TabsContent>

            <TabsContent value="strategist" className="mt-0">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-4 border-amber-500 pl-4 bg-amber-50/30 dark:bg-amber-900/10 py-3 rounded-r-lg">
                    &ldquo;{bios.strategist}&rdquo;
                </p>
            </TabsContent>
        </Tabs>
    );
};

export default BioTabs;
