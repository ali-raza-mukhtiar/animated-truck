export interface HUDPhase {
    threshold: [number, number];
    title: string;
    subtitle: string;
    details: string[];
}

export interface TransformerData {
    phases: HUDPhase[];
    stats: { label: string; value: string }[];
    footer: {
        statement: string;
        signature: string;
    };
}

export const transformerData: TransformerData = {
    phases: [
        {
            threshold: [0, 0.3],
            title: "TRANSFORMATION SEQUENCE",
            subtitle: "PRE-TRANSFORMATION // ENGINE ACTIVE",
            details: ["SYSTEM: IDLE", "CORE: ENGAGED", "STATUS: READY"]
        },
        {
            threshold: [0.3, 0.75],
            title: "SHIFTING MECHANISMS",
            subtitle: "TRANSFORMATION // PEAK ACTIVITY",
            details: ["SYSTEM: SHIFTING", "CORE: PEAK", "STATUS: DYNAMIC"]
        },
        {
            threshold: [0.75, 1],
            title: "HUMANOID FORM",
            subtitle: "ARRIVAL // SEQUENCE COMPLETE",
            details: ["SYSTEM: STABLE", "CORE: SYNCED", "STATUS: FINAL"]
        }
    ],
    stats: [
        { label: "MODEL", value: "TR-204" },
        { label: "POWER", value: "1.21 GW" },
        { label: "SYNC", value: "99.8%" }
    ],
    footer: {
        statement: "CINEMATIC TRANSFORMATION",
        signature: "DIRECTED BY ANTIGRAVITY"
    }
};
