(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/user-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserProvider",
    ()=>UserProvider,
    "useUser",
    ()=>useUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const UserContextObject = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function UserProvider({ children }) {
    _s();
    const [profile, setProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Initialize user data from localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserProvider.useEffect": ()=>{
            const loadUserData = {
                "UserProvider.useEffect.loadUserData": async ()=>{
                    try {
                        const storedProfile = localStorage.getItem("userProfile");
                        const storedProgress = localStorage.getItem("userProgress");
                        if (storedProfile) {
                            setProfile(JSON.parse(storedProfile));
                        }
                        if (storedProgress) {
                            setProgress(JSON.parse(storedProgress));
                        } else if (storedProfile) {
                            // Initialize progress if profile exists but progress doesn't
                            const newProgress = {
                                userId: JSON.parse(storedProfile).id,
                                points: 0,
                                completedExercises: [],
                                streak: 0,
                                level: 1,
                                totalMinutesTracked: 0,
                                lastActivityDate: new Date().toISOString()
                            };
                            setProgress(newProgress);
                            localStorage.setItem("userProgress", JSON.stringify(newProgress));
                        }
                    } catch (error) {
                        console.error("Error loading user data:", error);
                    } finally{
                        setIsLoading(false);
                    }
                }
            }["UserProvider.useEffect.loadUserData"];
            loadUserData();
        }
    }["UserProvider.useEffect"], []);
    const saveProfile = async (profileData)=>{
        try {
            const newProfile = {
                id: profile?.id || Math.random().toString(36).substr(2, 9),
                level: profileData.level || profile?.level || "",
                sports: profileData.sports || profile?.sports || [],
                objectives: profileData.objectives || profile?.objectives || "",
                injuries: profileData.injuries || profile?.injuries || "",
                createdAt: profile?.createdAt || new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            // Initialize progress if this is a new profile
            if (!progress) {
                const newProgress = {
                    userId: newProfile.id,
                    points: 100,
                    completedExercises: [],
                    streak: 1,
                    level: 1,
                    totalMinutesTracked: 0,
                    lastActivityDate: new Date().toISOString()
                };
                setProgress(newProgress);
                localStorage.setItem("userProgress", JSON.stringify(newProgress));
            }
            setProfile(newProfile);
            localStorage.setItem("userProfile", JSON.stringify(newProfile));
        } catch (error) {
            console.error("Error saving profile:", error);
            throw error;
        }
    };
    const updateProgress = async (exerciseId, minutesSpent)=>{
        if (!profile || !progress) return;
        try {
            const today = new Date().toDateString();
            const lastActivity = new Date(progress.lastActivityDate).toDateString();
            const isNewDay = today !== lastActivity;
            const pointsEarned = Math.round(minutesSpent * 5) // 5 points per minute
            ;
            const newStreak = isNewDay ? progress.streak + 1 : progress.streak;
            const updatedProgress = {
                ...progress,
                points: progress.points + pointsEarned,
                completedExercises: [
                    ...new Set([
                        ...progress.completedExercises,
                        exerciseId
                    ])
                ],
                streak: newStreak,
                level: Math.floor(progress.points / 1000) + 1,
                totalMinutesTracked: progress.totalMinutesTracked + minutesSpent,
                lastActivityDate: new Date().toISOString()
            };
            setProgress(updatedProgress);
            localStorage.setItem("userProgress", JSON.stringify(updatedProgress));
        } catch (error) {
            console.error("Error updating progress:", error);
            throw error;
        }
    };
    const getRecommendedExercises = ()=>{
        if (!profile) return [
            "squat",
            "pushup",
            "yoga"
        ];
        // Recommendations based on profile
        const recommendations = [];
        if (profile.objectives.includes("flexibilité") || profile.sports.includes("Yoga")) {
            recommendations.push("yoga");
        }
        if (profile.objectives.includes("force") || profile.sports.includes("Musculation")) {
            recommendations.push("pushup");
        }
        if (profile.objectives.includes("posture") || profile.objectives.includes("Améliorer")) {
            recommendations.push("squat");
        }
        return recommendations.length > 0 ? recommendations : [
            "squat",
            "pushup",
            "yoga"
        ];
    };
    const clearUserData = async ()=>{
        try {
            setProfile(null);
            setProgress(null);
            localStorage.removeItem("userProfile");
            localStorage.removeItem("userProgress");
        } catch (error) {
            console.error("Error clearing user data:", error);
            throw error;
        }
    };
    const value = {
        profile,
        progress,
        isLoading,
        saveProfile,
        updateProgress,
        getRecommendedExercises,
        clearUserData
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UserContextObject.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/user-context.tsx",
        lineNumber: 184,
        columnNumber: 10
    }, this);
}
_s(UserProvider, "0OabxuGSOwB+ULclFJ6dbOepXqg=");
_c = UserProvider;
function useUser() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(UserContextObject);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
}
_s1(useUser, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "UserProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=lib_user-context_tsx_b26b6b92._.js.map