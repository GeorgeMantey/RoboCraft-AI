

import { GoogleGenAI, Chat, Type, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

// Declare external libraries for TypeScript
declare var mermaid: any;
declare var jspdf: any;
declare var html2canvas: any;
declare var qrcode: any;
declare var renderMathInElement: any;
declare var katex: any;
declare var THREE: any;
declare var JSZip: any;


// --- INTERNATIONALIZATION (i18n) ---

const translations = {
    en: {
        langName: "English",
        languageNameForAI: "English",
        header: { title: "RoboCraft AI", subtitle: "An AI Mentor for Robotics Innovators and Enthusiasts" },
        suites: { teacher: "Educator Suite", student: "Learner Suite" },
        tabs: {
            // Educator
            insightDashboard: "Insight Dashboard",
            projectHub: "Project Lab",
            challengeBoard: "Challenge Board",
            languageArchitect: "Behavior Architect",
            documentationGenerator: "Datasheet Generator",
            codeReviewAssistant: "Code Reviewer",
            projectRubricGenerator: "Project Rubric",
            curriculumPlanner: "Curriculum Planner",
            quizGenerator: "Quiz Generator",
            starterCodeGenerator: "Starter Code",
            cybersecurityAdvisor: "Safety Protocol Advisor",
            hackathonPlanner: "Robo-Comp Planner",
            devlogGenerator: "Build Log Generator",
            projectIdeaGenerator: "Idea Generator",
            roboticDesignToolkit: "Robotics Design Hub",
            promptRefiner: "Prompt Studio",
            // Learner
            diagnosticsAgent: "AI Diagnostics Agent",
            skillTree: "Skill Tree",
            codeInTheWild: "Component Identifier",
            portfolioBuilder: "Project Portfolio",
            certificationHub: "Skill Badge Hub",
            flashcardGenerator: "Component Flashcards",
            conceptExplainer: "Concept Explainer",
            algorithmSolver: "Kinematics Solver",
            codingArena: "Simulation Arena",
            systemDesignVisualizer: "Circuit Visualizer",
            codingTutor: "Robotics Tutor",
            roboConnectHub: "RoboConnect Hub",
            projectShowcase: "Project Showcase",
        },
        toolInfo: {
            // Educator
            insightDashboard: "Your command center for classroom analytics. Get a real-time overview of student progress, see who is excelling or struggling, and receive AI-powered alerts for early intervention.",
            projectHub: "The Project Lab is your command center. Add students, assign them AI-generated robotics projects (from simple line-followers to complex robotic arms), and review their code and build logs.",
            challengeBoard: "Foster practical skills by posting 'bounties'—real-world robotics challenges with XP rewards. Review student submissions and watch them solve complex problems.",
            languageArchitect: "Design custom robot behaviors using an interactive state machine editor. Define states and transitions visually, and the AI will generate the corresponding microcontroller code and a diagram.",
            documentationGenerator: "Generate simplified, student-friendly datasheets for any electronic component. Provide a component name (e.g., 'HC-SR04 Ultrasonic Sensor'), and the AI will explain its pins, operation, and provide example code.",
            codeReviewAssistant: "Paste a student's robotics code (e.g., Arduino C++, Python for Raspberry Pi), and the AI will provide a thorough code review focusing on clarity, efficiency, and hardware interaction best practices.",
            projectRubricGenerator: "Describe a robotics project, and the AI will create a detailed rubric covering criteria like code quality, circuit design, build quality, and functionality for fair grading.",
            curriculumPlanner: "Outline your learning objectives for a robotics course, and the AI will build a structured lesson plan, complete with topics, hands-on activities, and assessment ideas.",
            quizGenerator: "Create a quiz on any robotics topic, from Ohm's Law to PID controllers. Select from multiple formats to test student understanding of both theoretical concepts and practical knowledge.",
            starterCodeGenerator: "Generate boilerplate code for common robotics tasks and platforms. Specify the microcontroller (e.g., Arduino Uno) and sensors/actuators to get a head start on projects.",
            cybersecurityAdvisor: "Describe a robotics project, and the AI will generate a checklist of crucial safety protocols, covering electrical safety (e.g., handling LiPo batteries), mechanical safety, and best practices.",
            hackathonPlanner: "Plan an exciting robotics competition. Provide a theme (e.g., 'Warehouse Automation'), and the AI will generate event schedules, challenge descriptions, and judging criteria.",
            devlogGenerator: "Teach students to document their engineering process. Provide project updates, and the AI will generate a structured build log, perfect for sharing with different audiences like peers or parents.",
            projectIdeaGenerator: "Spark creativity with unique robotics project ideas. Define a core technology and application area to generate novel concepts that solve real-world problems.",
            roboticDesignToolkit: "A unified hub for robot design. Generate a new, complete design plan from a description—including BOM, wiring, diagrams, and code—then refine it with an AI chat. Or, load and analyze an existing, detailed project file.",
            promptRefiner: "A structured studio to build, refine, and test high-quality prompts. Describe your goal and context, and let the AI construct an optimized prompt, then see a test run of its output.",
            // Learner
            diagnosticsAgent: "Stuck on your build? This expert AI agent helps you troubleshoot real-world robotics problems by analyzing your code, a photo of your wiring, and your description of the issue.",
            skillTree: "Embark on a gamified learning journey! Spend your Experience Points (XP) to unlock new skills, from basic electronics to advanced AI, and master the world of robotics at your own pace.",
            codeInTheWild: "Turn your workbench into a classroom! Use your camera or upload a photo to identify electronic components, get interactive diagrams, and ask an AI tutor for help.",
            portfolioBuilder: "Your personal collection of work. Save content, publish it to the Showcase, and use the AI to generate a professional, downloadable website to share your achievements.",
            certificationHub: "Earn skill badges and XP to prove your expertise. Choose a topic, take a diagnostic quiz for a personalized study plan, master the material, and pass the final exam to earn a verifiable badge.",
            flashcardGenerator: "Enter any robotics topic (e.g., 'Arduino Functions', 'Resistor Color Codes'), and the AI will instantly create a deck of interactive flashcards.",
            conceptExplainer: "Struggling with concepts like PID control, PWM, or Inverse Kinematics? The AI provides clear explanations, analogies, and quick quizzes to test your understanding.",
            algorithmSolver: "Explore robotics algorithms visually. See how kinematics equations come to life with a real-time 3D animation of a robotic arm that you can control.",
            codingArena: "Hone your skills in a virtual 3D simulation. The AI generates challenges (e.g., 'Navigate a maze'), and you write code to control a virtual robot, getting instant visual feedback.",
            systemDesignVisualizer: "Visualize and simulate electronics! Ask for a circuit and see an interactive diagram where you can click components to see how the system reacts.",
            codingTutor: "Your personal AI pair programmer. Get help debugging your Arduino code, ask questions about sensor libraries, or request quick challenges on any robotics topic.",
            roboConnectHub: "The Hardware Bridge. Connect directly to your Arduino to deploy logic, read sensor data in real-time, and control your robot without leaving the browser.",
            projectShowcase: "A gallery of inspiration. Browse projects published by your peers, see their designs, and learn from the community's creations.",
        },
        placeholders: {
            studentName: "e.g., Alan Turing",
            languageName: "e.g., 'Line Follower Logic', 'Obstacle Avoider'",
            keywordVariable: "e.g., 'Sensor Reading', 'Motor Speed'",
            keywordConditional: "e.g., 'If obstacle detected', 'if line is black'",
            keywordLoop: "e.g., 'Repeat while running'",
            keywordFunction: "e.g., 'Turn Left', 'Read Sensor'",
            keywordOutput: "e.g., 'Activate Motor', 'Set LED'",
            languageGoal: "e.g., 'A state machine for a simple obstacle-avoiding robot.'",
            laStateName: "e.g., 'Searching for Line'",
            laStateDesc: "e.g., 'Robot moves forward slowly'",
            laTransitionDesc: "e.g., 'If line sensor sees black'",
            docTopic: "e.g., 'Arduino Uno', 'SG90 Servo Motor'",
            docCodeSnippet: "Optional: Paste relevant code here to generate documentation for it...",
            curriculumGoals: "e.g., 'Students will understand basic circuits, sensor reading, and motor control.'",
            codeSnippet: "Paste student's code here...",
            projectGoal: "e.g., 'A simple Arduino script to blink an LED based on a button press.'",
            taskDescription: "e.g., 'A wheeled robot that can follow a black line on a white surface.'",
            quizTopic: "e.g., 'Ohm's Law', 'PID Controllers'",
            lessonTopic: "e.g., 'Introduction to Digital I/O on Arduino'",
            differentiationSupport: "e.g., 'Provide circuit diagrams for beginners', 'Add a challenge to implement PID control'",
            materials: "e.g., 'Each student needs an Arduino kit with a breadboard, LEDs, resistors, and a servo motor.'",
            starterCodeProject: "e.g., 'Reading temperature with a DHT11 sensor on an ESP32'",
            starterCodeLanguage: "e.g., 'Arduino C++', 'MicroPython'",
            cybersecurityContext: "e.g., 'A 2-wheeled mobile robot with multiple sensors powered by a 9V battery.'",
            hackathonTheme: "e.g., 'Automated Gardening', 'Assistive Robotics'",
            hackathonDuration: "e.g., '48 hours', 'Weekend'",
            hackathonLocation: "e.g., 'School Makerspace', 'Online via Discord'",
            hackathonLearningGoals: "e.g., 'Learn collaborative CAD design', 'Practice sensor integration', 'Focus on robust mechanical design'",
            devlogProjectName: "e.g., 'Grade 11 - Robotic Arm Project'",
            devlogUpdates: "e.g., 'This week, students finished 3D printing the arm segments and began wiring the servo motors. We faced challenges with power distribution but resolved them with a voltage regulator.'",
            ideaTech: "e.g., 'AI/Machine Learning'",
            ideaArea: "e.g., 'Healthcare'",
            toolkitDesignDesc: "e.g., 'A small, autonomous rover for exploring a room and mapping obstacles.'",
            agentIdea: "Describe your robot idea... e.g., 'A robotic arm that can sort colored blocks', 'A weather station that posts data online'",
            conceptTopic: "e.g., 'What is Pulse Width Modulation (PWM)?'",
            algorithmProblem: "e.g., 'Explain the forward kinematics for a simple 2-DOF robotic arm.'",
            practiceTopic: "e.g., 'A simple maze for a virtual robot'",
            visualizerPrompt: "e.g., 'A simple circuit to control an LED with a button'",
            studyGoal: "e.g., 'Master the basics of electronics for my next project'",
            tutorChat: "Type your robotics question...",
            promptRefinerChat: "Enter your initial prompt here...",
            promptStudioGoal: "e.g., 'Generate a quiz about Ohm's Law'",
            promptStudioContext: "e.g., 'The quiz is for 9th-grade students with basic electronics knowledge. Include 5 multiple-choice questions.'",
            wildChat: "Ask a follow-up question about this component...",
            rdhChat: "Ask for a modification, e.g., 'Swap the Arduino for an ESP32 and update the code.'",
            interviewConcept: "e.g., 'Control Systems', 'Data Structures'",
            interviewWeakTopics: "e.g., 'Kalman Filters, Inverse Kinematics'",
            practiceAnswer: "Type your code or answer here...",
            flashcardTopic: "e.g., 'Common Electronic Components'",
            numFlashcards: "e.g., 10",
            helpChat: "Ask a question about this tool...",
            projectHubStudentName: "Student Name...",
            projectHubTheme: "e.g., 'Mars Rover', 'Automated Greenhouse'",
            projectHubStudentWork: "Paste student's code, build log, or report here...",
            roboConnectLogic: "Type commands, e.g.,\nDIGITALWRITE 13 HIGH\nDELAY 1000\nDIGITALWRITE 13 LOW",
            roboConnectPin: "e.g., A0",
            diagnosticsSymptom: "e.g., 'My robot's wheels spin in the wrong direction.'",
            diagnosticsCode: "Paste your full Arduino sketch or other code here...",
            bountyTitle: "e.g., 'Egg Gripper Challenge'",
            bountyDesc: "e.g., 'Design a gripper that can pick up a raw egg without breaking it.'",
            bountyXP: "e.g., 500",
        },
        labels: {
            gradeLevel: "Experience Level:",
            languageName: "Behavior Name:",
            syntaxStyle: "Logic Style:",
            laStateName: "State Name:",
            laStateDesc: "State Description (Actions):",
            laFromState: "From State:",
            laToState: "To State:",
            laTransitionDesc: "Transition Condition:",
            laStates: "States",
            laTransitions: "Transitions",
            docTopic: "Component/Module Name:",
            docStyle: "Documentation Style:",
            docAudience: "Audience / Technical Level:",
            docBestPractices: "Include 'Best Practices' Section?",
            docCodeSnippet: "Code Snippet to Document (Optional):",
            studentName: "Student's Name:",
            projectGoal: "Project Goal/Description:",
            codeSnippet: "Student's Code Snippet:",
            taskDescription: "Project Description:",
            topic: "Topic / Content Area:",
            numQuestions: "Number of Questions:",
            questionTypes: "Question Types:",
            difficultyLevel: "Difficulty Level:",
            includeImage: "Include Header Image?",
            bloomsLevel: "Cognitive Skill Level:",
            lessonTopic: "Curriculum Topic / Primary Objective(s):",
            lessonStructure: "Curriculum Structure:",
            curricularFramework: "Curricular Framework:",
            materials: "Required Components/Software (Optional):",
            timeAllotment: "Time Allotment (in days):",
            differentiationSupport: "Specific Learner Needs (Optional):",
            projectName: "Project Name:",
            devlogUpdates: "Key Updates this Period:",
            audience: "Target Audience:",
            ideaTech: "Core Technology:",
            ideaArea: "Application Area:",
            toolkitDesignDesc: "Describe the robot you want to design:",
            budgetLevel: "Budget Level:",
            agentIdea: "Your Robot Idea:",
            studentWork: "Student's Buggy Code:",
            starterCodeProject: "Project Description:",
            starterCodeLanguage: "Platform/Language:",
            pedagogicalComments: "Include Pedagogical Comments?",
            language: "Platform/Framework:",
            masteryLanguage: "1. Choose a Technology to Explore",
            masteryCurriculum: "2. Select a Curriculum",
            cybersecurityContext: "Robot or System Context:",
            experienceLevel: "User/Student Experience Level:",
            hackathonTheme: "Theme:",
            duration: "Duration:",
            location: "Location / Venue:",
            learningGoals: "Learning Goals:",
            conceptTopic: "What robotics concept do you want to understand?",
            solverProblem: "Enter your kinematics or algorithm question:",
            kinematicsTheta1: "Theta 1 (Base Joint):",
            kinematicsTheta2: "Theta 2 (Elbow Joint):",
            practiceTopic: "Describe the simulation challenge:",
            practiceDifficulty: "Select a difficulty level:",
            visualizerPrompt: "What circuit or system do you want to see?",
            studyGoal: "What is your primary learning goal?",
            examProvider: "1. Choose a Topic Area:",
            examSelect: "2. Select Your Skill Badge:",
            knowledgeLevel: "3. Assess Your Current Knowledge:",
            hubAddNewStudent: "Add New Student to Roster:",
            practiceAnswer: "Your Answer:",
            readingLevel: "Technical Level:",
            flashcardTopic: "What topic do you want flashcards for?",
            numFlashcards: "Number of Cards:",
            correctAnswer: "Correct Answer:",
            projectHubGenerate: "Generate AI Project:",
            projectHubTheme: "Project Theme:",
            projectHubDifficulty: "Difficulty:",
            projectHubAvailable: "Available Projects",
            projectHubAssignments: "Student Assignments",
            projectHubAssignTo: "Assign to:",
            projectHubReviewWork: "Student's Work:",
            wildIdentify: "Analysis",
            wildDatasheet: "Interactive Pinout",
            wildCode: "Example Code",
            wildIdea: "Project Idea",
            wildTutor: "Tutor",
            rdhGenerate: "Generate New Design",
            rdhLoad: "Load & Analyze Project",
            roboConnectLogic: "Live Logic Deployer",
            roboConnectSensor: "Live Sensor Dashboard",
            roboConnectPin: "Sensor Pin:",
            roboConnectMonitor: "Serial Monitor",
            diagnosticsSymptom: "1. Describe the Symptom:",
            diagnosticsCode: "2. Paste Your Code:",
            diagnosticsWiring: "3. Upload Photo of Wiring:",
            bountyTitle: "Challenge Title:",
            bountyDesc: "Description:",
            bountyXP: "XP Reward:",
            promptStudioGoal: "1. Primary Goal:",
            promptStudioContext: "2. Context & Constraints:",
            promptStudioPersona: "3. AI Persona:",
            promptStudioFormat: "4. Output Format:",
            promptStudioRefined: "AI-Refined Prompt:",
            promptStudioTestRun: "Test Run Result:",
        },
        options: {
            docStyle: {
                readme: "Beginner's Guide",
                jsdoc: "Code Comments",
                api: "Simplified Datasheet",
            },
            docAudience: {
                beginner: "Beginner (Simple explanations)",
                intermediate: "Intermediate (Assumes some knowledge)",
                advanced: "Advanced (Concise, for experts)",
            },
            syntaxStyle: {
                cStyle: "State Machine (Switch-Case)",
                pythonStyle: "Behavior Tree (If-Else Logic)",
            },
            knowledgeLevel: {
                beginner: "Just Starting",
                intermediate: "Somewhat Familiar",
                advanced: "Feeling Confident"
            },
             technicalLevel: {
                beginner: "Beginner",
                intermediate: "Intermediate",
                advanced: "Advanced"
            },
            bloomsLevel: {
                remembering: "Remembering (Recall facts and basic concepts)",
                understanding: "Understanding (Explain ideas or concepts)",
                applying: "Applying (Use information in new situations)",
                analyzing: "Analyzing (Draw connections among ideas)",
                evaluating: "Evaluating (Justify a stand or decision)",
                creating: "Creating (Produce new or original work)",
            },
            lessonStructure: {
                "5day": "Standard 5-Day Plan",
                "workshop": "Project-Based Workshop (3 sessions)",
                "weekly": "High-Level Weekly Outline (4 weeks)",
            },
            curricularFramework: {
                "globalCompetition": "Global Competition (VEX/FIRST Model)",
                "accessibleHardware": "Accessible Hardware (Arduino/Pi - Africa Focus)",
                "futureTech": "Future Tech (AI/ROS - UAE Focus)",
                "universityFoundation": "University Foundation (Core Engineering)"
            },
            audience: {
                parents: "Parents & Guardians",
                admin: "School Administration",
                students: "Fellow Students / Peers",
            },
             difficultyLevel: {
                easy: "Easy",
                medium: "Medium",
                hard: "Hard"
            },
             budgetLevel: {
                low: "Budget-Friendly",
                medium: "Standard",
                high: "High-Performance"
            },
             examProvider: {
                platforms: "Platforms & Controllers",
                concepts: "Core Concepts",
                applications: "Applications"
            },
            platforms: {
                "arduino": "Arduino",
                "rpi": "Raspberry Pi",
                "esp32": "ESP32"
            },
            concepts: {
                "electronics": "Electronics Fundamentals",
                "control-systems": "Control Systems (PID)",
                "computer-vision": "Computer Vision Basics"
            },
            applications: {
                "mobile-robots": "Mobile Robots",
                "robotic-arms": "Robotic Arms"
            },
            ideaTech: {
                "ai-ml": "AI / Machine Learning",
                "iot": "Internet of Things (IoT)",
                "computer-vision": "Computer Vision",
                "biomimicry": "Biomimicry",
                "automation": "Automation",
                "sensors": "Advanced Sensor Networks"
            },
            ideaArea: {
                "healthcare": "Healthcare",
                "agriculture": "Agriculture",
                "environmental": "Environmental Monitoring",
                "assistive-tech": "Assistive Technology",
                "logistics": "Logistics & Warehousing",
                "entertainment": "Entertainment"
            },
            promptStudioPersona: {
                default: "Default AI Assistant",
                tutor: "Encouraging Robotics Tutor",
                engineer: "Expert Robotics Engineer",
                reviewer: "Constructive Code Reviewer",
                docs: "Technical Writer"
            },
            promptStudioFormat: {
                default: "Plain Text",
                json: "JSON",
                markdown: "Markdown List",
                code: "Code Block (Arduino C++)",
                steps: "Step-by-step Guide",
            }
        },
        questionTypes: {
            multipleChoice: "Multiple Choice",
            trueFalse: "True/False",
            shortAnswer: "Short Answer",
            fillInTheBlanks: "Fill in the Blanks",
            matching: "Matching Test"
        },
        curricula: {
            "Platforms & Microcontrollers": {
                "Arduino": "Arduino Fundamentals",
                "RaspberryPi": "Raspberry Pi for Robotics",
                "ESP32": "ESP32 with MicroPython",
            },
            "Core Concepts": {
                "Electronics": "Electronics Fundamentals (Ohm's Law, circuits)",
                "Mechanics": "Mechanical Design & Kinematics",
                "Sensors": "Sensors & Actuators",
                "ControlSystems": "Control Systems (PID Controllers)",
                "CV": "Introduction to Computer Vision",
                "ROS": "Robot Operating System (ROS) Basics"
            },
            "Project-Based Learning": {
                "MobileRobot": "Build a Mobile Robot",
                "RoboticArm": "Build a 3-Axis Robotic Arm",
                "Drone": "Build a Simple Drone",
                "IoTRobot": "IoT-Enabled Robotics"
            },
            "Standardized Curricula": {
                "Pearson": "Pearson BTEC Engineering",
                "NGSS": "NGSS-Aligned Robotics Projects",
                "IB": "IB Design Technology: Robotics Focus",
                "GhanaMOE": "Ghana MOE Pre-Engineering",
                "UAEMOE": "UAE MOE Advanced Robotics",
                "NigeriaMOE": "Nigeria MOE Technology & Innovation",
                "US_CSTA": "US CSTA K-12 Robotics Pathway",
                "RussiaNTI": "Russian National Technology Initiative (NTI) Robotics",
                "ChinaMOE": "China MOE AI & Robotics Standard",
                "IndiaNEP": "India NEP 2020 Robotics & AI",
                "FinlandCore": "Finnish Core Curriculum: Tech Ed",
                "SingaporeOLevel": "Singapore O-Level D&T Robotics"
            },
            "Associated Technologies": {
                "AI_ML": "AI & Machine Learning in Robotics",
                "IoT": "Internet of Things (IoT) Integration",
                "SLAM": "SLAM & Navigation Algorithms",
                "CAD": "3D Modeling & CAD for Robotics"
            }
        },
        buttons: {
            generate: "Generate",
            generating: "Generating...",
            submit: "Submit",
            submitting: "Submitting...",
            startLearning: "Start Learning Path",
            startOver: "Start Over",
            viewCertificate: "View Badge",
            nextModule: "Next Module",
            checkAnswer: "Check Answer",
            getAnalogy: "Explain with an Analogy",
            getQuiz: "Give me a Quick Quiz",
            listen: "Listen",
            stop: "Stop",
            copy: "Copy",
            copied: "Copied!",
            downloadPDF: "Download PDF",
            share: "Share",
            startFinalExam: "Start Final Exam",
            retakeExam: "Retake Exam",
            retakeQuiz: "Retake Quiz",
            addToPortfolio: "Add to Portfolio",
            added: "Added!",
            generateFlashcards: "Generate Flashcards for this Module",
            returnToLesson: "Return",
            addStudent: "Add Student",
            assignProject: "Assign",
            reviewWork: "Review Work",
            getReview: "Get AI Review",
            close: "Close",
            uploadFile: "Upload Project File",
            loadNew: "Load New Project",
            generateNewDesign: "Generate New Design",
            loadProject: "Load & Analyze Project",
            viewExample: "View Example Project",
            connect: "Connect to Device",
            disconnect: "Disconnect",
            deploy: "Deploy",
            startReading: "Start Reading",
            stopReading: "Stop Reading",
            publish: "Publish to Showcase",
            unpublish: "Remove from Showcase",
            view: "View",
            runSimulation: "Run Simulation",
            stopSimulation: "Stop",
            reset: "Reset",
            getDiagnosis: "Get AI Diagnosis",
            backToDashboard: "Back to Dashboard",
            viewDetails: "View Details",
            startCamera: "Start Camera",
            uploadImage: "Upload Image",
            generateWebsite: "Generate My Showcase Website",
            downloadWebsite: "Download Website (.zip)",
            postBounty: "Post Challenge",
            submitSolution: "Submit Solution",
            approve: "Approve",
            unlock: "Unlock",
            laAddState: "Add State",
            laAddTransition: "Add Transition",
            refine: "Refine & Test",
            refining: "Refining...",
        },
        misc: {
            progress: "Progress",
            certificateOfCompletion: "Skill Badge of Completion",
            certificateOfExcellence: "Skill Badge of Excellence",
            thisCertifiesThat: "This certifies that",
            hasSuccessfullyCompleted: "has demonstrated proficiency in",
            dateOfCompletion: "Date of Completion",
            nextSteps: "Where to Go Next?",
            aiSuggestion: "Based on your work with {topic}, here are a couple of areas you might want to explore next:",
            loading: "Loading...",
            loadingContent: "Generating content...",
            loadingPath: "Generating your personalized learning path...",
            loadingPathPatience: "Crafting your personalized learning path... This complex process can take up to 60 seconds. Thank you for your patience!",
            loadingBriefing: "Generating technology briefing...",
            finalExam: "Final Exam",
            examResults: "Exam Results",
            yourScore: "Your Score",
            passingScore: "Passing Score",
            status: "Status",
            passed: "Passed",
            failed: "Failed",
            congratsExcellent: "Congratulations on your exceptional performance!",
            congratsComplete: "Congratulations on completing the course!",
            promptToImprove: "You're close! Review the material and try the exam again to improve your score.",
            promptToRetry: "Don't give up! Review the material and give the exam another try.",
            quizScore: "Quiz Score",
            passingThreshold: "Passing Threshold",
            questionsCorrect: "Questions Correct",
            returnToLessonBanner: "Return to lesson:",
            projectHubRoster: "Student Roster",
            projectHubUnassigned: "No project assigned",
            projectHubReviewFor: "Review for",
            projectHubReviewing: "AI is reviewing the work...",
            noUnassignedProjects: "No unassigned projects. Generate one!",
            confirmStartOver: "Are you sure you want to start over? Your current progress will be lost.",
            workbenchEmpty: "Select a tab above to generate more information about this component.",
            tutorEmpty: "Identify a component to start a chat with the tutor.",
            rdhWelcome: "Welcome to the Robotics Design Hub!",
            rdhWelcomeSub: "Choose an option to begin designing or analyzing your robotics project.",
            rdhLoadedProject: "Loaded Project Document",
            rdhExample: "This tool accepts a structured JSON file. For a great example of the required format, you can download and inspect the <a href='/application/json' download='EcoSweep-UAE-Example.json'>EcoSweep-UAE-Example.json</a> file.",
            assemblyTitle: "Assembly & Delivery Guide",
            assemblySteps: "Assembly Steps",
            assemblyPrecautions: "Safety Precautions",
            assemblyTesting: "Testing Plan",
            assemblyDelivery: "Project Delivery",
            assemblyPerformance: "Performance Metrics",
            roboConnectStatus: "Status:",
            roboConnectConnected: "Connected",
            roboConnectDisconnected: "Disconnected",
            roboConnectInstructions: "1. Upload Listener Sketch",
            roboConnectInstructionsText: "To connect, first upload this simple 'Listener' sketch to your Arduino board using the Arduino IDE. You only need to do this once.",
            roboConnectNotSupported: "Web Serial API is not supported in this browser. Please use a recent version of Chrome, Edge, or Opera.",
            showcaseEmpty: "The Project Showcase is empty. Publish your work from your portfolio to inspire others!",
            author: "By Student",
            simChallenge: "Challenge",
            simGoal: "Goal",
            simCodeEditor: "Code Editor",
            simLog: "Simulation Log",
            simGenerating: "Generating 3D environment...",
            simWelcome: "Describe a challenge to generate a 3D simulation.",
            simComplete: "Simulation complete.",
            simStopped: "Simulation stopped by user.",
            diagnosticsPlaceholder: "Your detailed diagnosis will appear here.",
            dashboardPlaceholder: "Add students to the Project Lab to see their progress here.",
            earlyInterventionAlerts: "Early Intervention Alerts",
            studentDetails: "Student Details",
            noAlerts: "No active alerts. All students are on track!",
            assignedProject: "Assigned Project",
            skillBadges: "Skill Badges",
            portfolioItems: "Portfolio Items",
            diagnosticsRequests: "Diagnostics Requests",
            innovativeAspect: "Innovative Aspect",
            xp: "XP",
            cost: "Cost",
            unlocked: "Unlocked",
            locked: "Locked",
            mastered: "Mastered",
            prerequisites: "Prerequisites",
            activeBounties: "Active Challenges",
            createBounty: "Create a New Challenge",
            submissions: "Submissions",
            noSubmissions: "No submissions yet.",
            portfolioWebsitePreview: "Website Preview",
            selectItem: "Select a portfolio item...",
            noBounties: "No active challenges. Ask your educator to post one!",
            promptStudioPlaceholder: "The AI's refined prompt and test run will appear here.",
        }
    },
    ar: {
        langName: "العربية",
        languageNameForAI: "Arabic",
        header: { title: "RoboCraft AI | روبوكرافت", subtitle: "مرشد ذكاء اصطناعي لمبتكري وهواة الروبوتات" },
        suites: { teacher: "مجموعة المعلم", student: "مجموعة المتعلم" },
        tabs: {
            insightDashboard: "لوحة التحكم التحليلية",
            projectHub: "معمل المشاريع",
            challengeBoard: "لوحة التحديات",
            languageArchitect: "مهندس السلوكيات",
            documentationGenerator: "مولد البيانات الفنية",
            codeReviewAssistant: "مراجع الأكواد",
            projectRubricGenerator: "تقييم المشاريع",
            curriculumPlanner: "مخطط المناهج",
            quizGenerator: "مولد الاختبارات",
            starterCodeGenerator: "الكود المبدئي",
            cybersecurityAdvisor: "مرشد السلامة",
            hackathonPlanner: "مخطط المسابقات",
            devlogGenerator: "سجل البناء",
            projectIdeaGenerator: "مولد الأفكار",
            roboticDesignToolkit: "مركز تصميم الروبوتات",
            promptRefiner: "ستوديو الأوامر",
            diagnosticsAgent: "وكيل التشخيص الذكي",
            skillTree: "شجرة المهارات",
            codeInTheWild: "محدد المكونات",
            portfolioBuilder: "ملف المشاريع",
            certificationHub: "مركز شارات المهارة",
            flashcardGenerator: "بطاقات المكونات",
            conceptExplainer: "شرح المفاهيم",
            algorithmSolver: "حال الكينماتيكا",
            codingArena: "ساحة المحاكاة",
            systemDesignVisualizer: "متخيل الدوائر",
            codingTutor: "مدرس الروبوتات",
            roboConnectHub: "مركز توصيل الروبوت",
            projectShowcase: "معرض المشاريع",
        },
        toolInfo: {
            insightDashboard: "مركز قيادتك لتحليلات الفصل الدراسي. احصل على نظرة عامة فورية على تقدم الطلاب، واعرف من يتفوق أو يواجه صعوبات، واستقبل تنبيهات مدعومة بالذكاء الاصطناعي للتدخل المبكر.",
            projectHub: "معمل المشاريع هو مركز قيادتك. أضف الطلاب، وقم بتعيين مشاريع روبوتات مولدة بالذكاء الاصطناعي (من روبوتات تتبع الخط البسيطة إلى الأذرع الروبوتية المعقدة)، وراجع أكوادهم وسجلات البناء.",
            challengeBoard: "عزز المهارات العملية عن طريق نشر 'مكافآت'—تحديات روبوتات واقعية مع مكافآت نقاط خبرة. راجع تقديمات الطلاب وشاهدهم يحلون مشاكل معقدة.",
            languageArchitect: "صمم سلوكيات روبوت مخصصة باستخدام محرر تفاعلي لحالات الآلة. حدد الحالات والانتقالات بصريًا، وسيقوم الذكاء الاصطناعي بإنشاء كود المتحكم الدقيق المقابل ومخطط.",
            documentationGenerator: "أنشئ أوراق بيانات مبسطة وسهلة للطلاب لأي مكون إلكتروني. قدم اسم المكون (مثل 'HC-SR04 Ultrasonic Sensor')، وسيقوم الذكاء الاصطناعي بشرح أطرافه وتشغيله وتوفير كود مثال.",
            codeReviewAssistant: "الصق كود روبوتات الطالب (مثل Arduino C++، Python لـ Raspberry Pi)، وسيقدم الذكاء الاصطناعي مراجعة شاملة للكود تركز على الوضوح والكفاءة وأفضل ممارسات التفاعل مع الأجهزة.",
            projectRubricGenerator: "صف مشروع روبوتات، وسيقوم الذكاء الاصطناعي بإنشاء تقييم مفصل يغطي معايير مثل جودة الكود، تصميم الدائرة، جودة البناء، والوظائف لتقييم عادل.",
            curriculumPlanner: "حدد أهدافك التعليمية لدورة الروبوتات، وسيبني الذكاء الاصطناعي خطة دروس منظمة، كاملة بالمواضيع والأنشطة العملية وأفكار التقييم.",
            quizGenerator: "أنشئ اختبارًا حول أي موضوع في الروبوتات، من قانون أوم إلى وحدات تحكم PID. اختر من بين تنسيقات متعددة لاختبار فهم الطلاب للمفاهيم النظرية والمعرفة العملية.",
            starterCodeGenerator: "أنشئ كودًا مبدئيًا لمهام ومنصات الروبوتات الشائعة. حدد المتحكم الدقيق (مثل Arduino Uno) والمستشعرات/المشغلات للحصول على بداية سريعة للمشاريع.",
            cybersecurityAdvisor: "صف مشروع روبوتات، وسيقوم الذكاء الاصطناعي بإنشاء قائمة تحقق لبروتوكولات السلامة الحاسمة، تغطي السلامة الكهربائية (مثل التعامل مع بطاريات LiPo)، والسلامة الميكانيكية، وأفضل ممارسات.",
            hackathonPlanner: "خطط لمسابقة روبوتات مثيرة. قدم موضوعًا (مثل 'أتمتة المستودعات')، وسيقوم الذكاء الاصطناعي بإنشاء جداول زمنية للحدث، وأوصاف التحديات، ومعايير التحكيم.",
            devlogGenerator: "علم الطلاب توثيق عمليتهم الهندسية. قدم تحديثات المشروع، وسيقوم الذكاء الاصطناعي بإنشاء سجل بناء منظم، مثالي للمشاركة مع جماهير مختلفة مثل الأقران أو أولياء الأمور.",
            projectIdeaGenerator: "أطلق شرارة الإبداع بأفكار مشاريع روبوتات فريدة. حدد تقنية أساسية ومجال تطبيق لتوليد مفاهيم جديدة تحل مشاكل العالم الحقيقي.",
            roboticDesignToolkit: "مركز موحد لتصميم الروبوتات. أنشئ خطة تصميم جديدة وكاملة من وصف—بما في ذلك قائمة المواد، والتوصيلات، والمخططات، والكود—ثم قم بتحسينها عبر محادثة مع الذكاء الاصطناعي. أو قم بتحميل وتحليل ملف مشروع مفصل موجود مسبقًا.",
            promptRefiner: "ستوديو منظم لبناء وصقل واختبار الأوامر عالية الجودة. صف هدفك وسياقك، ودع الذكاء الاصطناعي يبني أمرًا محسنًا، ثم شاهد نتيجة تشغيله التجريبي.",
            diagnosticsAgent: "هل علقت في مشروعك؟ يساعدك وكيل الذكاء الاصطناعي الخبير هذا على استكشاف مشكلات الروبوتات في العالم الحقيقي وإصلاحها من خلال تحليل الكود الخاص بك، وصورة لتوصيلاتك، ووصفك للمشكلة.",
            skillTree: "انطلق في رحلة تعلم ممتعة! أنفق نقاط الخبرة (XP) لفتح مهارات جديدة، من الإلكترونيات الأساسية إلى الذكاء الاصطناعي المتقدم، وأتقن عالم الروبوتات بالسرعة التي تناسبك.",
            codeInTheWild: "حوّل طاولة عملك إلى فصل دراسي! استخدم الكاميرا أو قم بتحميل صورة لتحديد المكونات الإلكترونية، والحصول على مخططات تفاعلية، واطلب المساعدة من مدرس الذكاء الاصطناعي.",
            portfolioBuilder: "مجموعتك الشخصية من أعمالك. احفظ المحتوى، وانشره في المعرض، واستخدم الذكاء الاصطناعي لإنشاء موقع ويب احترافي قابل للتنزيل لمشاركة إنجازاتك.",
            certificationHub: "احصل على شارات المهارة ونقاط الخبرة لإثبات خبرتك. اختر موضوعًا، وأجرِ اختبارًا تشخيصيًا لخطة دراسية مخصصة، وأتقن المادة، واجتاز الاختبار النهائي لكسب شارة يمكن التحقق منها.",
            flashcardGenerator: "أدخل أي موضوع في الروبوتات (مثل 'دوال الأردوينو'، 'رموز ألوان المقاومات')، وسيقوم الذكاء الاصطناعي على الفور بإنشاء مجموعة من البطاقات التعليمية التفاعلية.",
            conceptExplainer: "هل تواجه صعوبة في فهم مفاهيم مثل التحكم PID أو PWM أو الكينماتيكا العكسية؟ يقدم الذكاء الاصطناعي شروحات واضحة وتشبيهات واختبارات سريعة لاختبار فهمك.",
            algorithmSolver: "استكشف خوارزميات الروبوتات بصريًا. شاهد كيف تنبض معادلات الكينماتيكا بالحياة من خلال رسوم متحركة ثلاثية الأبعاد لذراع روبوتية يمكنك التحكم فيها.",
            codingArena: "اصقل مهاراتك في محاكاة روبوتات افتراضية ثلاثية الأبعاد. يقوم الذكاء الاصطناعي بتوليد تحديات (مثل 'التنقل في متاهة')، وأنت تكتب الكود للتحكم في روبوت افتراضي، وتحصل على تغذية راجعة بصرية فورية.",
            systemDesignVisualizer: "تصور وحاكي الإلكترونيات! اطلب دائرة كهربائية وشاهد مخططًا تفاعليًا يمكنك فيه النقر على المكونات لترى كيف يتفاعل النظام.",
            codingTutor: "مبرمجك الزوجي الشخصي من الذكاء الاصطناعي. احصل على مساعدة في تصحيح أخطاء كود الأردوينو الخاص بك، أو اطرح أسئلة حول مكتبات المستشعرات، أو اطلب تحديات سريعة في أي موضوع يتعلق بالروبوتات.",
            roboConnectHub: "جسر الأجهزة. اتصل مباشرة بلوحة الأردوينو الخاصة بك لنشر المنطق وقراءة بيانات المستشعرات في الوقت الفعلي والتحكم في الروبوت الخاص بك دون مغادرة المتصفح.",
            projectShowcase: "معرض للإلهام. تصفح المشاريع التي نشرها زملاؤك، وشاهد تصميماتهم، وتعلم من إبداعات المجتمع.",
        },
        placeholders: {
            studentName: "مثال: الخوارزمي",
            languageName: "مثال: 'منطق تتبع الخط'، 'متجنب العقبات'",
            keywordVariable: "مثال: 'قراءة المستشعر'، 'سرعة المحرك'",
            keywordConditional: "مثال: 'إذا تم اكتشاف عائق'، 'إذا كان الخط أسود'",
            keywordLoop: "مثال: 'كرر أثناء التشغيل'",
            keywordFunction: "مثال: 'انعطف يسارًا'، 'اقرأ المستشعر'",
            keywordOutput: "مثال: 'تفعيل المحرك'، 'ضبط LED'",
            languageGoal: "مثال: 'مخطط حالة لروبوت بسيط يتجنب العقبات.'",
            laStateName: "مثال: 'البحث عن الخط'",
            laStateDesc: "مثال: 'الروبوت يتحرك للأمام ببطء'",
            laTransitionDesc: "مثال: 'إذا رأى مستشعر الخط اللون الأسود'",
            docTopic: "مثال: 'Arduino Uno'، 'محرك سيرفو SG90'",
            docCodeSnippet: "اختياري: الصق الكود ذي الصلة هنا لإنشاء وثائق له...",
            curriculumGoals: "مثال: 'سيفهم الطلاب الدوائر الأساسية وقراءة المستشعرات والتحكم في المحركات.'",
            codeSnippet: "الصق كود الطالب هنا...",
            projectGoal: "مثال: 'برنامج أردوينو بسيط لجعل LED يومض بناءً على ضغطة زر.'",
            taskDescription: "مثال: 'روبوت بعجلات يمكنه تتبع خط أسود على سطح أبيض.'",
            quizTopic: "مثال: 'قانون أوم'، 'وحدات تحكم PID'",
            lessonTopic: "مثال: 'مقدمة في الإدخال/الإخراج الرقمي على الأردوينو'",
            differentiationSupport: "مثال: 'توفير مخططات الدوائر للمبتدئين'، 'إضافة تحدي لتنفيذ تحكم PID'",
            materials: "مثال: 'يحتاج كل طالب إلى مجموعة أدوات أردوينو مع لوحة تجارب، ومصابيح LED، ومقاومات، ومحرك سيرفو.'",
            starterCodeProject: "مثال: 'قراءة درجة الحرارة باستخدام مستشعر DHT11 على ESP32'",
            starterCodeLanguage: "مثال: 'Arduino C++'، 'MicroPython'",
            cybersecurityContext: "مثال: 'روبوت متحرك بعجلتين مع مستشعرات متعددة يعمل ببطارية 9 فولت.'",
            hackathonTheme: "مثال: 'الزراعة الآلية'، 'الروبوتات المساعدة'",
            hackathonDuration: "مثال: '48 ساعة'، 'عطلة نهاية الأسبوع'",
            hackathonLocation: "مثال: 'مساحة الصانعين في المدرسة'، 'عبر الإنترنت عبر ديسكورد'",
            hackathonLearningGoals: "مثال: 'تعلم التصميم التعاوني CAD'، 'ممارسة تكامل المستشعرات'، 'التركيز على التصميم الميكانيكي القوي'",
            devlogProjectName: "مثال: 'الصف الحادي عشر - مشروع الذراع الروبوتية'",
            devlogUpdates: "مثال: 'هذا الأسبوع، انتهى الطلاب من طباعة أجزاء الذراع ثلاثية الأبعاد وبدأوا في توصيل محركات السيرفو. واجهتنا تحديات في توزيع الطاقة لكننا حللناها باستخدام منظم جهد.'",
            ideaTech: "مثال: 'الذكاء الاصطناعي/تعلم الآلة'",
            ideaArea: "مثال: 'الرعاية الصحية'",
            toolkitDesignDesc: "مثال: 'مركبة جوالة صغيرة مستقلة لاستكشاف غرفة ورسم خريطة للعقبات.'",
            agentIdea: "صف فكرة الروبوت الخاص بك... مثال: 'ذراع روبوتية يمكنها فرز الكتل الملونة'، 'محطة طقس تنشر البيانات عبر الإنترنت'",
            conceptTopic: "مثال: 'ما هو تعديل عرض النبضة (PWM)؟'",
            algorithmProblem: "مثال: 'اشرح الكينماتيكا الأمامية لذراع روبوتية بسيطة ذات درجتي حرية.'",
            practiceTopic: "مثال: 'متاهة بسيطة لروبوت افتراضي'",
            visualizerPrompt: "مثال: 'دائرة بسيطة للتحكم في LED باستخدام زر'",
            studyGoal: "مثال: 'إتقان أساسيات الإلكترونيات لمشروعي القادم'",
            tutorChat: "اكتب سؤالك عن الروبوتات...",
            promptRefinerChat: "أدخل الأمر الأولي هنا...",
            promptStudioGoal: "مثال: 'إنشاء اختبار قصير عن قانون أوم'",
            promptStudioContext: "مثال: 'الاختبار لطلاب الصف التاسع ولديهم معرفة أساسية بالإلكترونيات. يجب أن يحتوي على 5 أسئلة اختيار من متعدد.'",
            wildChat: "اطرح سؤال متابعة حول هذا المكون...",
            rdhChat: "اطلب تعديلاً، مثال: 'استبدل الأردوينو بـ ESP32 وحدث الكود.'",
            interviewConcept: "مثال: 'أنظمة التحكم'، 'هياكل البيانات'",
            interviewWeakTopics: "مثال: 'مرشحات كالمان، الكينماتيكا العكسية'",
            practiceAnswer: "اكتب الكود أو الإجابة هنا...",
            flashcardTopic: "مثال: 'المكونات الإلكترونية الشائعة'",
            numFlashcards: "مثال: 10",
            helpChat: "اطرح سؤالاً حول هذه الأداة...",
            projectHubStudentName: "اسم الطالب...",
            projectHubTheme: "مثال: 'مركبة المريخ'، 'دفيئة آلية'",
            projectHubStudentWork: "الصق كود الطالب، سجل البناء، أو التقرير هنا...",
            roboConnectLogic: "اكتب الأوامر، مثال:\nDIGITALWRITE 13 HIGH\nDELAY 1000\nDIGITALWRITE 13 LOW",
            roboConnectPin: "مثال: A0",
            diagnosticsSymptom: "مثال: 'عجلات الروبوت تدور في الاتجاه الخاطئ.'",
            diagnosticsCode: "الصق كود الأردوينو الكامل أو أي كود آخر هنا...",
            bountyTitle: "مثال: 'تحدي القابض البيض'",
            bountyDesc: "مثال: 'صمم قابضًا يمكنه التقاط بيضة نيئة دون كسرها.'",
            bountyXP: "مثال: 500",
        },
        labels: {
            gradeLevel: "مستوى الخبرة:",
            languageName: "اسم السلوك:",
            syntaxStyle: "نمط المنطق:",
            laStateName: "اسم الحالة:",
            laStateDesc: "وصف الحالة (الإجراءات):",
            laFromState: "من الحالة:",
            laToState: "إلى الحالة:",
            laTransitionDesc: "شرط الانتقال:",
            laStates: "الحالات",
            laTransitions: "الانتقالات",
            docTopic: "اسم المكون/الوحدة:",
            docStyle: "نمط الوثائق:",
            docAudience: "الجمهور / المستوى التقني:",
            docBestPractices: "تضمين قسم 'أفضل الممارسات'؟",
            docCodeSnippet: "مقتطف كود لتوثيقه (اختياري):",
            studentName: "اسم الطالب:",
            projectGoal: "هدف/وصف المشروع:",
            codeSnippet: "مقتطف كود الطالب:",
            taskDescription: "وصف المشروع:",
            topic: "الموضوع / مجال المحتوى:",
            numQuestions: "عدد الأسئلة:",
            questionTypes: "أنواع الأسئلة:",
            difficultyLevel: "مستوى الصعوبة:",
            includeImage: "تضمين صورة رأس؟",
            bloomsLevel: "مستوى المهارة المعرفية:",
            lessonTopic: "موضوع المنهج / الأهداف الأساسية:",
            lessonStructure: "هيكل المنهج:",
            curricularFramework: "الإطار المنهجي:",
            materials: "المكونات/البرامج المطلوبة (اختياري):",
            timeAllotment: "الوقت المخصص (بالأيام):",
            differentiationSupport: "احتياجات المتعلم الخاصة (اختياري):",
            projectName: "اسم المشروع:",
            devlogUpdates: "التحديثات الرئيسية لهذه الفترة:",
            audience: "الجمهور المستهدف:",
            ideaTech: "التقنية الأساسية:",
            ideaArea: "مجال التطبيق:",
            toolkitDesignDesc: "صف الروبوت الذي تريد تصميمه:",
            budgetLevel: "مستوى الميزانية:",
            agentIdea: "فكرة الروبوت الخاصة بك:",
            studentWork: "كود الطالب الذي به أخطاء:",
            starterCodeProject: "وصف المشروع:",
            starterCodeLanguage: "المنصة/اللغة:",
            pedagogicalComments: "تضمين تعليقات تربوية؟",
            language: "المنصة/الإطار:",
            masteryLanguage: "1. اختر تقنية لاستكشافها",
            masteryCurriculum: "2. اختر منهجًا دراسيًا",
            cybersecurityContext: "سياق الروبوت أو النظام:",
            experienceLevel: "مستوى خبرة المستخدم/الطالب:",
            hackathonTheme: "الموضوع:",
            duration: "المدة:",
            location: "الموقع / المكان:",
            learningGoals: "الأهداف التعليمية:",
            conceptTopic: "ما هو مفهوم الروبوتات الذي تريد فهمه؟",
            solverProblem: "أدخل سؤالك عن الكينماتيكا أو الخوارزمية:",
            kinematicsTheta1: "ثيتا 1 (المفصل الأساسي):",
            kinematicsTheta2: "ثيتا 2 (مفصل الكوع):",
            practiceTopic: "صف تحدي المحاكاة:",
            practiceDifficulty: "اختر مستوى صعوبة:",
            visualizerPrompt: "ما الدائرة أو النظام الذي تريد رؤيته؟",
            studyGoal: "ما هو هدفك التعليمي الأساسي؟",
            examProvider: "1. اختر مجال الموضوع:",
            examSelect: "2. اختر شارة المهارة الخاصة بك:",
            knowledgeLevel: "3. قيم معرفتك الحالية:",
            hubAddNewStudent: "أضف طالبًا جديدًا إلى القائمة:",
            practiceAnswer: "إجابتك:",
            readingLevel: "المستوى التقني:",
            flashcardTopic: "ما الموضوع الذي تريد بطاقات تعليمية له؟",
            numFlashcards: "عدد البطاقات:",
            correctAnswer: "الإجابة الصحيحة:",
            projectHubGenerate: "أنشئ مشروع ذكاء اصطناعي:",
            projectHubTheme: "موضوع المشروع:",
            projectHubDifficulty: "الصعوبة:",
            projectHubAvailable: "المشاريع المتاحة",
            projectHubAssignments: "واجبات الطلاب",
            projectHubAssignTo: "تعيين إلى:",
            projectHubReviewWork: "عمل الطالب:",
            wildIdentify: "تحليل",
            wildDatasheet: "المنافذ التفاعلية",
            wildCode: "مثال الكود",
            wildIdea: "فكرة مشروع",
            wildTutor: "المدرس",
            rdhGenerate: "إنشاء تصميم جديد",
            rdhLoad: "تحميل وتحليل مشروع",
            roboConnectLogic: "ناشر المنطق المباشر",
            roboConnectSensor: "لوحة بيانات المستشعر الحية",
            roboConnectPin: "منفذ المستشعر:",
            roboConnectMonitor: "مراقب السيريال",
            diagnosticsSymptom: "1. صف العَرَض:",
            diagnosticsCode: "2. الصق الكود الخاص بك:",
            diagnosticsWiring: "3. قم بتحميل صورة للتوصيلات:",
            bountyTitle: "عنوان التحدي:",
            bountyDesc: "الوصف:",
            bountyXP: "مكافأة نقاط الخبرة:",
            promptStudioGoal: "1. الهدف الأساسي:",
            promptStudioContext: "2. السياق والقيود:",
            promptStudioPersona: "3. شخصية الذكاء الاصطناعي:",
            promptStudioFormat: "4. تنسيق الإخراج:",
            promptStudioRefined: "الأمر المحسن بواسطة الذكاء الاصطناعي:",
            promptStudioTestRun: "نتيجة التشغيل التجريبي:",
        },
        options: {
            docStyle: {
                readme: "دليل المبتدئين",
                jsdoc: "تعليقات الكود",
                api: "ورقة بيانات مبسطة",
            },
            docAudience: {
                beginner: "مبتدئ (شروحات بسيطة)",
                intermediate: "متوسط (يفترض بعض المعرفة)",
                advanced: "متقدم (موجز، للخبراء)",
            },
            syntaxStyle: {
                cStyle: "مخطط الحالة (Switch-Case)",
                pythonStyle: "شجرة السلوك (If-Else Logic)",
            },
            knowledgeLevel: {
                beginner: "بدأت للتو",
                intermediate: "على دراية إلى حد ما",
                advanced: "أشعر بالثقة"
            },
             technicalLevel: {
                beginner: "مبتدئ",
                intermediate: "متوسط",
                advanced: "متقدم"
            },
            bloomsLevel: {
                remembering: "التذكر (استدعاء الحقائق والمفاهيم الأساسية)",
                understanding: "الفهم (شرح الأفكار أو المفاهيم)",
                applying: "التطبيق (استخدام المعلومات في مواقف جديدة)",
                analyzing: "التحليل (ربط العلاقات بين الأفكار)",
                evaluating: "التقييم (تبرير موقف أو قرار)",
                creating: "الإبداع (إنتاج عمل جديد أو أصلي)",
            },
            lessonStructure: {
                "5day": "خطة قياسية لمدة 5 أيام",
                "workshop": "ورشة عمل قائمة على المشاريع (3 جلسات)",
                "weekly": "مخطط أسبوعي عالي المستوى (4 أسابيع)",
            },
            curricularFramework: {
                "globalCompetition": "المعيار العالمي للمسابقات (نموذج VEX/FIRST)",
                "accessibleHardware": "الأجهزة المتاحة (نموذج Arduino/Pi - تركيز أفريقي)",
                "futureTech": "تقنيات المستقبل (نموذج AI/ROS - تركيز إماراتي)",
                "universityFoundation": "التأسيس الجامعي (هندسة أساسية)"
            },
            audience: {
                parents: "الآباء وأولياء الأمور",
                admin: "إدارة المدرسة",
                students: "الزملاء / الأقران",
            },
             difficultyLevel: {
                easy: "سهل",
                medium: "متوسط",
                hard: "صعب"
            },
             budgetLevel: {
                low: "صديقة للميزانية",
                medium: "قياسي",
                high: "عالي الأداء"
            },
             examProvider: {
                platforms: "المنصات والمتحكمات",
                concepts: "المفاهيم الأساسية",
                applications: "التطبيقات"
            },
            platforms: {
                "arduino": "أردوينو",
                "rpi": "رازبيري باي",
                "esp32": "ESP32"
            },
            concepts: {
                "electronics": "أساسيات الإلكترونيات",
                "control-systems": "أنظمة التحكم (PID)",
                "computer-vision": "أساسيات رؤية الحاسوب"
            },
            applications: {
                "mobile-robots": "الروبوتات المتنقلة",
                "robotic-arms": "الأذرع الروبوتية"
            },
            ideaTech: {
                "ai-ml": "الذكاء الاصطناعي / تعلم الآلة",
                "iot": "إنترنت الأشياء (IoT)",
                "computer-vision": "رؤية الحاسوب",
                "biomimicry": "المحاكاة الحيوية",
                "automation": "الأتمتة",
                "sensors": "شبكات الاستشعار المتقدمة"
            },
            ideaArea: {
                "healthcare": "الرعاية الصحية",
                "agriculture": "الزراعة",
                "environmental": "المراقبة البيئية",
                "assistive-tech": "التكنولوجيا المساعدة",
                "logistics": "الخدمات اللوجستية والمستودعات",
                "entertainment": "الترفيه"
            },
            promptStudioPersona: {
                default: "مساعد ذكاء اصطناعي افتراضي",
                tutor: "مدرس روبوتات مشجع",
                engineer: "مهندس روبوتات خبير",
                reviewer: "مراجع أكواد بناء",
                docs: "كاتب تقني"
            },
            promptStudioFormat: {
                default: "نص عادي",
                json: "JSON",
                markdown: "قائمة ماركداون",
                code: "كتلة كود (Arduino C++)",
                steps: "دليل خطوة بخطوة",
            }
        },
        questionTypes: {
            multipleChoice: "الاختيار من متعدد",
            trueFalse: "صح/خطأ",
            shortAnswer: "إجابة قصيرة",
            fillInTheBlanks: "املأ الفراغات",
            matching: "مطابقة"
        },
        curricula: {
            "Platforms & Microcontrollers": {
                "Arduino": "أساسيات الأردوينو",
                "RaspberryPi": "رازبيري باي للروبوتات",
                "ESP32": "ESP32 مع مايكروبايثون",
            },
            "Core Concepts": {
                "Electronics": "أساسيات الإلكترونيات (قانون أوم، الدوائر)",
                "Mechanics": "التصميم الميكانيكي والكينماتيكا",
                "Sensors": "المستشعرات والمشغلات",
                "ControlSystems": "أنظمة التحكم (وحدات تحكم PID)",
                "CV": "مقدمة في رؤية الحاسوب",
                "ROS": "أساسيات نظام تشغيل الروبوتات (ROS)"
            },
            "Project-Based Learning": {
                "MobileRobot": "بناء روبوت متنقل",
                "RoboticArm": "بناء ذراع روبوتية ثلاثية المحاور",
                "Drone": "بناء طائرة بدون طيار بسيطة",
                "IoTRobot": "الروبوتات الممكنة بإنترنت الأشياء"
            },
            "Standardized Curricula": {
                "Pearson": "هندسة بيرسون BTEC",
                "NGSS": "مشاريع روبوتات متوافقة مع NGSS",
                "IB": "تكنولوجيا التصميم (IB): تركيز على الروبوتات",
                "GhanaMOE": "منهج وزارة التعليم الغانية: ما قبل الهندسة",
                "UAEMOE": "منهج وزارة التعليم الإماراتية: الروبوتات المتقدمة",
                "NigeriaMOE": "منهج وزارة التعليم النيجيرية: التكنولوجيا والابتكار",
                "US_CSTA": "مسار الروبوتات CSTA K-12 (الولايات المتحدة)",
                "RussiaNTI": "مبادرة التكنولوجيا الوطنية الروسية (NTI) للروبوتات",
                "ChinaMOE": "معيار الذكاء الاصطناعي والروبوتات لوزارة التعليم الصينية",
                "IndiaNEP": "سياسة التعليم الوطنية الهندية 2020: الروبوتات والذكاء الاصطناعي",
                "FinlandCore": "المنهج الفنلندي الأساسي: التعليم التقني",
                "SingaporeOLevel": "المستوى O في سنغافورة: تصميم وتكنولوجيا الروبوتات"
            },
            "Associated Technologies": {
                "AI_ML": "الذكاء الاصطناعي وتعلم الآلة في الروبوتات",
                "IoT": "تكامل إنترنت الأشياء (IoT)",
                "SLAM": "خوارزميات SLAM والملاحة",
                "CAD": "النمذجة ثلاثية الأبعاد و CAD للروبوتات"
            }
        },
        buttons: {
            generate: "إنشاء",
            generating: "جاري الإنشاء...",
            submit: "إرسال",
            submitting: "جاري الإرسال...",
            startLearning: "ابدأ مسار التعلم",
            startOver: "ابدأ من جديد",
            viewCertificate: "عرض الشارة",
            nextModule: "الوحدة التالية",
            checkAnswer: "تحقق من الإجابة",
            getAnalogy: "اشرح بتشبيه",
            getQuiz: "أعطني اختبارًا سريعًا",
            listen: "استمع",
            stop: "إيقاف",
            copy: "نسخ",
            copied: "تم النسخ!",
            downloadPDF: "تنزيل PDF",
            share: "مشاركة",
            startFinalExam: "ابدأ الاختبار النهائي",
            retakeExam: "إعادة الاختبار",
            retakeQuiz: "إعادة الاختبار القصير",
            addToPortfolio: "أضف إلى الملف",
            added: "تمت الإضافة!",
            generateFlashcards: "أنشئ بطاقات لهذه الوحدة",
            returnToLesson: "عودة",
            addStudent: "أضف طالب",
            assignProject: "تعيين",
            reviewWork: "مراجعة العمل",
            getReview: "احصل على مراجعة AI",
            close: "إغلاق",
            uploadFile: "تحميل ملف المشروع",
            loadNew: "تحميل مشروع جديد",
            generateNewDesign: "إنشاء تصميم جديد",
            loadProject: "تحميل وتحليل مشروع",
            viewExample: "عرض مشروع مثال",
            connect: "الاتصال بالجهاز",
            disconnect: "قطع الاتصال",
            deploy: "نشر",
            startReading: "بدء القراءة",
            stopReading: "إيقاف القراءة",
            publish: "نشر في المعرض",
            unpublish: "إزالة من المعرض",
            view: "عرض",
            runSimulation: "تشغيل المحاكاة",
            stopSimulation: "إيقاف",
            reset: "إعادة تعيين",
            getDiagnosis: "احصل على تشخيص ذكي",
            backToDashboard: "العودة إلى لوحة التحكم",
            viewDetails: "عرض التفاصيل",
            startCamera: "ابدأ الكاميرا",
            uploadImage: "تحميل صورة",
            generateWebsite: "أنشئ موقعي للعرض",
            downloadWebsite: "تنزيل الموقع (.zip)",
            postBounty: "نشر التحدي",
            submitSolution: "تقديم الحل",
            approve: "موافقة",
            unlock: "فتح",
            laAddState: "أضف حالة",
            laAddTransition: "أضف انتقال",
            refine: "صقل واختبر",
            refining: "جاري الصقل...",
        },
        misc: {
            progress: "التقدم",
            certificateOfCompletion: "شارة إتمام المهارة",
            certificateOfExcellence: "شارة التميز في المهارة",
            thisCertifiesThat: "هذه الشهادة تثبت أن",
            hasSuccessfullyCompleted: "قد أظهر كفاءة في",
            dateOfCompletion: "تاريخ الإنجاز",
            nextSteps: "إلى أين تتجه بعد ذلك؟",
            aiSuggestion: "بناءً على عملك في {topic}، إليك بعض المجالات التي قد ترغب في استكشافها بعد ذلك:",
            loading: "جاري التحميل...",
            loadingContent: "جاري إنشاء المحتوى...",
            loadingPath: "جاري إنشاء مسار التعلم المخصص لك...",
            loadingPathPatience: "جاري صياغة مسار التعلم المخصص لك... قد تستغرق هذه العملية المعقدة ما يصل إلى 60 ثانية. شكرًا لصبرك!",
            loadingBriefing: "جاري إنشاء موجز التكنولوجيا...",
            finalExam: "الاختبار النهائي",
            examResults: "نتائج الاختبار",
            yourScore: "نتيجتك",
            passingScore: "درجة النجاح",
            status: "الحالة",
            passed: "ناجح",
            failed: "راسب",
            congratsExcellent: "تهانينا على أدائك الاستثنائي!",
            congratsComplete: "تهانينا على إكمال الدورة!",
            promptToImprove: "لقد اقتربت! راجع المادة وحاول إجراء الاختبار مرة أخرى لتحسين نتيجتك.",
            promptToRetry: "لا تستسلم! راجع المادة وجرب الاختبار مرة أخرى.",
            quizScore: "نتيجة الاختبار القصير",
            passingThreshold: "عتبة النجاح",
            questionsCorrect: "الأسئلة الصحيحة",
            returnToLessonBanner: "العودة إلى الدرس:",
            projectHubRoster: "قائمة الطلاب",
            projectHubUnassigned: "لم يتم تعيين مشروع",
            projectHubReviewFor: "مراجعة لـ",
            projectHubReviewing: "يقوم الذكاء الاصطناعي بمراجعة العمل...",
            noUnassignedProjects: "لا توجد مشاريع غير معينة. قم بإنشاء واحد!",
            confirmStartOver: "هل أنت متكد أنك تريد البدء من جديد؟ سيتم فقدان تقدمك الحالي.",
            workbenchEmpty: "اختر علامة تبويب أعلاه لإنشاء مزيد من المعلومات حول هذا المكون.",
            tutorEmpty: "حدد مكونًا لبدء محادثة مع المعلم.",
            rdhWelcome: "مرحبًا بك في مركز تصميم الروبوتات!",
            rdhWelcomeSub: "اختر خيارًا لبدء تصميم أو تحليل مشروع الروبوتات الخاص بك.",
            rdhLoadedProject: "مستند المشروع الذي تم تحميله",
            rdhExample: "تقبل هذه الأداة ملف JSON منظم. للحصول على مثال رائع للتنسيق المطلوب، يمكنك تنزيل وفحص ملف <a href='/application/json' download='EcoSweep-UAE-Example.json'>EcoSweep-UAE-Example.json</a>.",
            assemblyTitle: "دليل التجميع والتسليم",
            assemblySteps: "خطوات التجميع",
            assemblyPrecautions: "احتياطات السلامة",
            assemblyTesting: "خطة الاختبار",
            assemblyDelivery: "تسليم المشروع",
            assemblyPerformance: "مقاييس الأداء",
            roboConnectStatus: "الحالة:",
            roboConnectConnected: "متصل",
            roboConnectDisconnected: "غير متصل",
            roboConnectInstructions: "1. تحميل كود المستمع",
            roboConnectInstructionsText: "للاتصال، قم أولاً بتحميل كود 'المستمع' البسيط هذا إلى لوحة الأردوينو الخاصة بك باستخدام بيئة تطوير الأردوينو. تحتاج فقط إلى القيام بذلك مرة واحدة.",
            roboConnectNotSupported: "Web Serial API غير مدعوم في هذا المتصفح. يرجى استخدام إصدار حديث من Chrome أو Edge أو Opera.",
            showcaseEmpty: "معرض المشاريع فارغ. انشر أعمالك من ملفك الشخصي لإلهام الآخرين!",
            author: "بواسطة طالب",
            simChallenge: "التحدي",
            simGoal: "الهدف",
            simCodeEditor: "محرر الكود",
            simLog: "سجل المحاكاة",
            simGenerating: "جاري إنشاء بيئة ثلاثية الأبعاد...",
            simWelcome: "صف تحديًا لإنشاء محاكاة ثلاثية الأبعاد.",
            simComplete: "اكتملت المحاكاة.",
            simStopped: "تم إيقاف المحاكاة من قبل المستخدم.",
            diagnosticsPlaceholder: "سيظهر تشخيصك المفصل هنا.",
            dashboardPlaceholder: "أضف طلابًا إلى معمل المشاريع لترى تقدمهم هنا.",
            earlyInterventionAlerts: "تنبيهات التدخل المبكر",
            studentDetails: "تفاصيل الطالب",
            noAlerts: "لا توجد تنبيهات نشطة. جميع الطلاب يسيرون على الطريق الصحيح!",
            assignedProject: "المشروع المعين",
            skillBadges: "شارات المهارة",
            portfolioItems: "عناصر الملف الشخصي",
            diagnosticsRequests: "طلبات التشخيص",
            innovativeAspect: "الجانب المبتكر",
            xp: "نقاط خبرة",
            cost: "التكلفة",
            unlocked: "مفتوح",
            locked: "مغلق",
            mastered: "متقن",
            prerequisites: "المتطلبات",
            activeBounties: "التحديات النشطة",
            createBounty: "إنشاء تحدي جديد",
            submissions: "التقديمات",
            noSubmissions: "لا توجد تقديمات بعد.",
            portfolioWebsitePreview: "معاينة الموقع",
            selectItem: "اختر عنصرًا من الملف...",
            noBounties: "لا توجد تحديات نشطة. اطلب من معلمك نشر واحد!",
            promptStudioPlaceholder: "سيظهر هنا الأمر المحسن من الذكاء الاصطناعي ونتيجة التشغيل التجريبي.",
        }
    }
};

// --- ECOSWEEP EXAMPLE PROJECT DATA ---
const ECOSWEEP_UAE_PROJECT = {
  "id": "example-001",
  "name": "EcoSweep-UAE",
  "lastModified": "2023-09-15T14:30:00Z",
  "robotPurpose": "The EcoSweep-UAE is designed to autonomously collect small debris and microplastics from UAE beaches and coastal areas. It combines efficient waste collection with environmental monitoring capabilities to support conservation efforts and maintain the pristine condition of UAE's coastal environments.",
  "targetEnvironment": "Coastal beaches and shallow water areas in the UAE. The robot must operate in sandy terrain, handle small obstacles, and function in temperatures ranging from 25°C to 45°C. It should be resistant to salt water exposure and occasional light waves or water splashes.",
  "constraints": "- Maximum weight: 15kg to ensure portability\n- Size constraints: 60cm x 40cm x 30cm maximum dimensions\n- Battery life: Minimum 4 hours of continuous operation\n- Must be waterproof to IP65 rating\n- Materials must be corrosion-resistant for saltwater environments\n- Cost target: Under 2000 AED for materials and components",
  "specifications": {
    "dimensions": "58cm length x 38cm width x 25cm height",
    "weight": "12.5kg including battery",
    "powerSource": "24V 5000mAh LiFePO4 battery with solar charging capability",
    "operatingTime": "4.5 hours on full charge, extended with solar input",
    "maxSpeed": "5 km/h on firm sand",
    "collectionCapacity": "2 liters of debris",
    "controlSystem": "Arduino Mega 2560 with ESP32 for wireless communication"
  },
  "materials": [
    { "id": "mat-001", "name": "Marine-grade aluminum", "quantity": 1, "unit": "sheet", "purpose": "Main chassis construction" },
    { "id": "mat-002", "name": "Polycarbonate", "quantity": 2, "unit": "sheets", "purpose": "Protective covers and debris container" },
    { "id": "mat-003", "name": "Silicone rubber", "quantity": 1, "unit": "sheet", "purpose": "Waterproofing seals" },
    { "id": "mat-004", "name": "Nylon mesh", "quantity": 1, "unit": "roll", "purpose": "Debris collection filter" },
    { "id": "mat-005", "name": "Stainless steel fasteners", "quantity": 50, "unit": "pieces", "purpose": "Assembly hardware" }
  ],
  "components": [
    { "id": "comp-001", "name": "DC geared motors", "quantity": 4, "purpose": "Wheel drive system" },
    { "id": "comp-002", "name": "Arduino Mega 2560", "quantity": 1, "purpose": "Main controller" },
    { "id": "comp-003", "name": "ESP32 module", "quantity": 1, "purpose": "Wireless communication" },
    { "id": "comp-004", "name": "Ultrasonic sensors", "quantity": 5, "purpose": "Obstacle detection" },
    { "id": "comp-005", "name": "GPS module", "quantity": 1, "purpose": "Location tracking" },
    { "id": "comp-006", "name": "Servo motors", "quantity": 2, "purpose": "Collection mechanism control" },
    { "id": "comp-007", "name": "Water quality sensors", "quantity": 1, "purpose": "Environmental monitoring" },
    { "id": "comp-008", "name": "Solar panel", "quantity": 1, "purpose": "Supplementary power" },
    { "id": "comp-009", "name": "LiFePO4 battery", "quantity": 1, "purpose": "Main power source" },
    { "id": "comp-010", "name": "All-terrain wheels", "quantity": 4, "purpose": "Locomotion" }
  ],
  "constructionSteps": [
    { "id": "step-001", "text": "Cut aluminum sheet according to chassis template, including mounting holes for components." },
    { "id": "step-002", "text": "Assemble the base chassis frame using stainless steel fasteners, ensuring all joints are secure." },
    { "id": "step-003", "text": "Mount the DC motors to the chassis using the motor mounting brackets and secure with fasteners." },
    { "id": "step-004", "text": "Attach wheels to the motor shafts, ensuring proper alignment and secure connection." },
    { "id": "step-005", "text": "Install the battery compartment and secure the battery with appropriate restraints." },
    { "id": "step-006", "text": "Mount the Arduino Mega and ESP32 in the waterproof electronics enclosure." },
    { "id": "step-007", "text": "Connect motors to the motor drivers and connect drivers to the Arduino." },
    { "id": "step-008", "text": "Install and wire all sensors according to the wiring diagram, using waterproof connectors." },
    { "id": "step-009", "text": "Mount the solar panel on top of the chassis with adjustable bracket for optimal sun exposure." },
    { "id": "step-010", "text": "Assemble the debris collection mechanism, including servo motors and collection container." },
    { "id": "step-011", "text": "Install the nylon mesh filter in the collection container, ensuring proper tensioning." },
    { "id": "step-012", "text": "Apply silicone sealant to all joints and openings to ensure waterproof integrity." },
    { "id": "step-013", "text": "Attach the polycarbonate protective covers using rubber gaskets to maintain waterproofing." },
    { "id": "step-014", "text": "Upload the control software to the Arduino and ESP32 modules." },
    { "id": "step-015", "text": "Perform initial calibration of all sensors and test basic movement functions." }
  ],
  "performanceMetrics": {
    "predicted": [
      { "metric": "Debris collection rate", "value": "0.5 liters per hour" },
      { "metric": "Battery life", "value": "4.5 hours" },
      { "metric": "Area coverage", "value": "500 square meters per hour" },
      { "metric": "Obstacle avoidance success", "value": "95%" },
      { "metric": "Microplastic capture efficiency", "value": "70% of particles >2mm" }
    ],
    "actual": [
      { "metric": "Debris collection rate", "value": "0.43 liters per hour" },
      { "metric": "Battery life", "value": "4.2 hours" },
      { "metric": "Area coverage", "value": "480 square meters per hour" },
      { "metric": "Obstacle avoidance success", "value": "92%" },
      { "metric": "Microplastic capture efficiency", "value": "65% of particles >2mm" }
    ]
  },
  "testingPlan": "1. Initial functionality testing in controlled environment\n2. Waterproofing test: Spray test followed by shallow water immersion test\n3. Sand mobility testing on different types of beach sand (dry, wet, compact)\n4. Obstacle course testing with typical beach obstacles (rocks, driftwood, etc.)\n5. Collection efficiency testing with simulated debris\n6. Battery life testing under various load conditions\n7. Environmental sensor calibration and accuracy testing\n8. Full integration testing in actual beach environment\n9. Long-duration reliability testing (8-hour continuous operation)\n10. User interface and remote control testing",
  "uaeRelevance": "The EcoSweep-UAE directly supports the UAE's commitment to environmental sustainability and marine conservation as outlined in the UAE Vision 2021 and the National Climate Change Plan. The UAE has over 1,300 km of coastline which is vital to the nation's tourism, recreation, and biodiversity. This robot helps maintain these pristine environments while collecting valuable environmental data.\n\nThe design specifically addresses UAE's unique coastal conditions, including high temperatures and sandy beaches. It incorporates solar power, aligning with the UAE's renewable energy initiatives. The project also supports STEM education goals by providing students with hands-on experience in robotics, environmental science, and sustainable engineering solutions for local challenges."
};

// --- TYPE DEFINITIONS ---
interface CertificateDetails {
    id: string;
    name: string; // Student name
    course: string;
    date: string;
    badgeStyle: 'bronze' | 'silver' | 'gold' | 'diamond';
}

interface PortfolioItem {
    id: string;
    title: string;
    content: string;
    sourceTool: string;
    date: string;
    isPublished: boolean;
}

interface LearningModule {
    title: string;
    learningObjectives: string[];
    lessonContent: string;
    activities: { title: string; description: string; solution: string; }[];
    interactiveQuestions: { type: string; question: string }[];
    endOfLessonQuiz: { question: string; options: string[]; correctAnswer: string; topic: string; }[];
    isMilestoneProject: boolean;
    milestoneProjectDetails: { brief: string; deliverables: string[]; } | null;
    isGenerating: boolean;
    weakTopics: string[] | null;
    status: 'pending' | 'complete';
    quizAnswers: (string | null)[];
    quizScore: number | null;
}

interface Project {
    id: string;
    title: string;
    description: string;
    difficulty: string;
    theme: string;
}

interface Assignment {
    studentId: string;
    projectId: string;
}

interface DiagnosticHistoryItem {
    timestamp: string;
    symptom: string;
    diagnosis: string;
}

interface Student {
    id: string;
    name: string;
    // Simulated data for dashboard
    simulatedBadges: { name: string, style: CertificateDetails['badgeStyle'] }[];
    simulatedPortfolioCount: number;
    diagnosticHistory: DiagnosticHistoryItem[];
}

interface Bounty {
    id: string;
    title: string;
    description: string;
    xp: number;
    createdBy: string; // "Educator" or an ID
    submissions: BountySubmission[];
}

interface BountySubmission {
    studentId: string;
    portfolioItemId: string;
    status: 'pending' | 'approved';
}

type WorkbenchAnalysis = {
    content: any | null; // Can be string for text or object for pinout
    isLoading: boolean;
    error: string | null;
};

type Design = {
    designPhilosophy: string;
    billOfMaterials: { component: string; category: string; justification: string; }[];
    systemDiagram: string;
    wiringGuide: { fromComponent: string; fromPin: string; toComponent: string; toPin: string; }[];
    starterCode: string;
    assemblyAndDelivery: {
        steps: string[];
        precautions: string[];
        testing: string[];
        delivery: string[];
        performance: string[];
    }
};

interface BehaviorState {
    id: number;
    name: string;
    description: string;
}

interface BehaviorTransition {
    id: number;
    from: number;
    to: number;
    condition: string;
}

interface SkillNode {
    id: string;
    name: string;
    description: string;
    xpCost: number;
    position: { x: number; y: number };
    prerequisites: string[];
    tier: number;
}

interface AppState {
    activeSuite: 'teacher' | 'student';
    teacher: {
        activeTab: string;
        outputs: { [key: string]: string };
        isLoading: { [key: string]: boolean };
        errors: { [key: string]: string | null };
        languageArchitect: {
            states: BehaviorState[];
            transitions: BehaviorTransition[];
        };
        promptRefiner: {
            isLoading: boolean;
            error: string | null;
            refinedPrompt: string | null;
            testResponse: string | null;
        };
        projectHub: {
            students: Student[];
            projects: Project[];
            assignments: Assignment[];
            isGeneratingProject: boolean;
            error: string | null;
            reviewModal: {
                isOpen: boolean;
                isLoading: boolean;
                assignment: Assignment | null,
                studentName: string | null;
                projectTitle: string | null;
                reviewContent: string | null;
                error: string | null;
            };
        };
        challengeBoard: {
            bounties: Bounty[];
            isCreating: boolean;
            error: string | null;
        },
        roboticDesignToolkit: {
            stage: 'chooser' | 'form' | 'generating' | 'result' | 'loaded';
            error: string | null;
            design: Design | null;
            activeTab: 'overview' | 'bom' | 'wiring' | 'code' | 'assembly';
            chat: Chat | null;
            history: { role: 'user' | 'model', parts: { text: string }[] }[];
            isChatLoading: boolean;
            chatError: string | null;
            loadedProject: any | null;
            loadedProjectActiveTab: 'overview' | 'specifications' | 'bom' | 'construction' | 'testing';
        };
        insightDashboard: {
            view: 'grid' | 'detail';
            selectedStudentId: string | null;
        };
    };
    student: {
        xp: number;
        activeTab: string;
        outputs: { [key: string]: string };
        isLoading: { [key: string]: boolean };
        errors: { [key: string]: string | null };
        portfolio: PortfolioItem[];
        portfolioGenerator: {
            isGenerating: boolean;
            generatedHtml: string | null;
            error: string | null;
        };
        showcaseModal: {
            isOpen: boolean;
            item: PortfolioItem | null;
        };
        challengeBoard: {
            selectedBountyId: string | null;
            submissionModalOpen: boolean;
        },
        roboticDesignToolkit: { //Mirrors teacher state
            stage: 'chooser' | 'form' | 'generating' | 'result' | 'loaded';
            error: string | null;
            design: Design | null;
            activeTab: 'overview' | 'bom' | 'wiring' | 'code' | 'assembly';
            chat: Chat | null;
            history: { role: 'user' | 'model', parts: { text: string }[] }[];
            isChatLoading: boolean;
            chatError: string | null;
            loadedProject: any | null;
            loadedProjectActiveTab: 'overview' | 'specifications' | 'bom' | 'construction' | 'testing';
        };
        diagnosticsAgent: {
            symptom: string;
            code: string;
            imageData: { name: string; type: string; data: string; } | null;
            isLoading: boolean;
            error: string | null;
            diagnosis: string | null;
        };
        codeInTheWild: {
            view: 'idle' | 'camera' | 'preview' | 'analyzing' | 'workbench';
            imageData: string | null;
            stream: MediaStream | null;
            error: string | null; // For setup errors like camera access
            isAnalyzing: boolean; // For initial analysis loading state
            workbench: {
                activeTab: 'identify' | 'pinout' | 'code' | 'idea' | 'tutor';
                componentName: string | null;
                analysis: {
                    identify: WorkbenchAnalysis;
                    pinout: WorkbenchAnalysis;
                    code: WorkbenchAnalysis;
                    idea: WorkbenchAnalysis;
                };
                chat: Chat | null;
                chatHistory: { role: 'user' | 'model', parts: { text: string }[] }[];
                isChatLoading: boolean;
                chatError: string | null;
            }
        };
        flashcardGenerator: {
            cards: { term: string; definition: string; }[];
            isLoading: boolean;
            error: string | null;
            isTermListVisible: boolean;
        };
        conceptExplainer: {
            topic: string;
            explanation: string;
            analogy: string;
            quiz: {
                question: string;
                options: { A: string; B: string; C: string; D: string; };
                answer: string;
                explanation: string;
            } | null;
            isLoading: boolean;
            isAnalogyLoading: boolean;
            isQuizLoading: boolean;
            error: string | null;
        };
        skillTree: {
            nodeStatus: { [nodeId: string]: 'locked' | 'unlocked' | 'mastered' };
            modal: {
                isOpen: boolean;
                nodeId: string | null;
            }
        };
        certificationHub: {
            view: 'selection' | 'study-plan' | 'exam' | 'results' | 'certificate';
            selectedExam: string | null;
            knowledgeLevel: 'beginner' | 'intermediate' | 'advanced' | null;
            isLoading: boolean;
            error: string | null;
            studyPlan: LearningModule[];
            examQuestions: any[];
            examAnswers: (string | null)[];
            examScore: number | null;
            certificateDetails: CertificateDetails | null;
            remediationContent: { explanation: string, flashcards: { term: string, definition: string }[] } | null;
            projectSuggestions: { title: string, description: string }[] | null;
        };
        codingTutor: {
            chat: Chat | null;
            history: { role: 'user' | 'model', parts: { text: string }[] }[];
            isLoading: boolean;
            error: string | null;
        };
        roboConnectHub: {
            port: any | null; // In a real app, use `SerialPort` type
            reader: any | null;
            writer: any | null;
            isConnected: boolean;
            serialHistory: string[];
            sensorData: number[];
            isReadingSensor: boolean;
            error: string | null;
        };
        simulationArena: {
            view: 'idle' | 'generating' | 'ready' | 'simulating';
            challenge: {
                description: string;
                goal: string;
                environment: {
                    type: 'maze' | 'obstacles';
                    walls?: { position: string; rotation?: string; scale: string }[];
                    obstacles?: { position: string; radius: string }[];
                    goalPosition?: string;
                } | null;
            };
            userCode: string;
            simulationLog: string[];
            error: string | null;
            isSimStopping: boolean;
        };
        systemDesignVisualizer: {
            circuit: {
                components: { id: string, type: 'source' | 'resistor' | 'led' | 'button', label: string, position: { x: number, y: number } }[];
                wires: { from: string, to: string }[];
            } | null;
            interactiveState: { [key: string]: any };
        },
        algorithmSolver: {
            explanation: string | null;
            kinematics: {
                forward: ((theta1: number, theta2: number) => {x: number, y: number}) | null;
            },
            armState: {
                theta1: number;
                theta2: number;
            }
        },
    };
    language: 'en' | 'ar';
    ui: {
        activeHelpTooltip: string | null;
        tts: {
            isSpeaking: boolean;
            currentUtterance: SpeechSynthesisUtterance | null;
        }
    }
}

// --- TAB DEFINITIONS ---
// Define these as constants to ensure they are not regenerated on each render cycle,
// which can lead to UI bugs like disappearing tabs.
type ToolKey = keyof typeof translations.en.tabs;

const EDUCATOR_TABS: ToolKey[] = [
    'insightDashboard', 'projectHub', 'roboticDesignToolkit', 'challengeBoard', 'languageArchitect', 'documentationGenerator', 'codeReviewAssistant',
    'projectRubricGenerator', 'curriculumPlanner', 'quizGenerator', 'starterCodeGenerator',
    'cybersecurityAdvisor', 'hackathonPlanner', 'devlogGenerator', 'projectIdeaGenerator',
    'promptRefiner'
];

const LEARNER_TABS: ToolKey[] = [
    'skillTree', 'challengeBoard', 'roboticDesignToolkit', 'diagnosticsAgent', 'codeInTheWild', 'roboConnectHub', 'codingArena', 'portfolioBuilder', 'projectShowcase', 'certificationHub', 'flashcardGenerator',
    'conceptExplainer', 'algorithmSolver', 'systemDesignVisualizer', 'codingTutor'
];

// --- SKILL TREE DATA ---
const SKILL_TREE_DATA: SkillNode[] = [
    // Tier 0: Foundation
    { id: 'start', name: 'Start Here', description: 'The beginning of your journey.', xpCost: 0, position: { x: 50, y: 95 }, prerequisites: [], tier: 0 },
    // Tier 1: Basics
    { id: 'electronics_1', name: 'Electronics 101', description: 'Learn about voltage, current, resistance, and basic circuits.', xpCost: 100, position: { x: 25, y: 80 }, prerequisites: ['start'], tier: 1 },
    { id: 'programming_1', name: 'Programming 101', description: 'Understand variables, loops, and functions in Arduino C++.', xpCost: 100, position: { x: 75, y: 80 }, prerequisites: ['start'], tier: 1 },
    // Tier 2: Core Skills
    { id: 'sensors_1', name: 'Basic Sensors', description: 'Read data from digital (buttons) and analog (potentiometers) sensors.', xpCost: 250, position: { x: 15, y: 65 }, prerequisites: ['electronics_1'], tier: 2 },
    { id: 'actuators_1', name: 'Basic Actuators', description: 'Control LEDs, buzzers, and basic DC motors.', xpCost: 250, position: { x: 35, y: 65 }, prerequisites: ['electronics_1'], tier: 2 },
    { id: 'control_flow', name: 'Control Flow', description: 'Master if/else statements and complex logical conditions.', xpCost: 250, position: { x: 65, y: 65 }, prerequisites: ['programming_1'], tier: 2 },
    { id: 'libraries', name: 'Using Libraries', description: 'Learn to include and use pre-written code for complex components.', xpCost: 250, position: { x: 85, y: 65 }, prerequisites: ['programming_1'], tier: 2 },
    // Tier 3: Intermediate
    { id: 'motors_advanced', name: 'Advanced Motors', description: 'Control servo and stepper motors with precision.', xpCost: 500, position: { x: 25, y: 50 }, prerequisites: ['actuators_1', 'libraries'], tier: 3 },
    { id: 'comms_1', name: 'Serial Communication', description: 'Send data between your robot and a computer.', xpCost: 500, position: { x: 50, y: 50 }, prerequisites: ['control_flow'], tier: 3 },
    { id: 'sensors_advanced', name: 'Advanced Sensors', description: 'Integrate ultrasonic, infrared, and temperature sensors.', xpCost: 500, position: { x: 75, y: 50 }, prerequisites: ['sensors_1', 'libraries'], tier: 3 },
    // Tier 4: Advanced Concepts
    { id: 'wireless', name: 'Wireless Control', description: 'Use Bluetooth or Wi-Fi (ESP32) to control your robot remotely.', xpCost: 1000, position: { x: 35, y: 35 }, prerequisites: ['comms_1', 'motors_advanced'], tier: 4 },
    { id: 'pid', name: 'PID Control', description: 'Implement PID controllers for smooth and stable movements.', xpCost: 1000, position: { x: 65, y: 35 }, prerequisites: ['comms_1', 'sensors_advanced'], tier: 4 },
    // Tier 5: Expert
    { id: 'cv_basics', name: 'Computer Vision', description: 'Use a camera with a Raspberry Pi to detect colors and shapes.', xpCost: 2000, position: { x: 50, y: 20 }, prerequisites: ['wireless', 'pid'], tier: 5 },
    // Tier 6: Mastery
    { id: 'ai_ml', name: 'Onboard AI/ML', description: 'Run simple machine learning models on an embedded device.', xpCost: 5000, position: { x: 50, y: 5 }, prerequisites: ['cv_basics'], tier: 6 },
];


// --- INITIAL STATE ---

let appState: AppState = {
    activeSuite: 'teacher',
    teacher: {
        activeTab: 'insightDashboard',
        outputs: {},
        isLoading: {},
        errors: {},
        languageArchitect: {
            states: [{ id: 1, name: 'Idle', description: 'Waiting for a command.' }],
            transitions: [],
        },
        promptRefiner: {
            isLoading: false,
            error: null,
            refinedPrompt: null,
            testResponse: null,
        },
        projectHub: {
            students: [ // Pre-populate for demo purposes
                { id: 'student-1', name: 'Ada Lovelace', simulatedBadges: [{name: 'Arduino', style: 'gold'}, {name:'Electronics Fundamentals', style: 'silver'}], simulatedPortfolioCount: 2, diagnosticHistory: [] },
                { id: 'student-2', name: 'Grace Hopper', simulatedBadges: [{name: 'Arduino', style: 'bronze'}], simulatedPortfolioCount: 1, diagnosticHistory: [] },
                { id: 'student-3', name: 'Charles Babbage', simulatedBadges: [], simulatedPortfolioCount: 0, diagnosticHistory: [] },
            ],
            projects: [],
            assignments: [],
            isGeneratingProject: false,
            error: null,
            reviewModal: {
                isOpen: false,
                isLoading: false,
                assignment: null,
                studentName: null,
                projectTitle: null,
                reviewContent: null,
                error: null,
            },
        },
        challengeBoard: {
            bounties: [],
            isCreating: false,
            error: null,
        },
        roboticDesignToolkit: {
            stage: 'chooser',
            error: null,
            design: null,
            activeTab: 'overview',
            chat: null,
            history: [],
            isChatLoading: false,
            chatError: null,
            loadedProject: null,
            loadedProjectActiveTab: 'overview',
        },
        insightDashboard: {
            view: 'grid',
            selectedStudentId: null,
        },
    },
    student: {
        xp: 0,
        activeTab: 'skillTree',
        outputs: {},
        isLoading: {},
        errors: {},
        portfolio: [],
        portfolioGenerator: {
            isGenerating: false,
            generatedHtml: null,
            error: null,
        },
        showcaseModal: {
            isOpen: false,
            item: null,
        },
        challengeBoard: {
            selectedBountyId: null,
            submissionModalOpen: false,
        },
        roboticDesignToolkit: { // Mirrored state
            stage: 'chooser',
            error: null,
            design: null,
            activeTab: 'overview',
            chat: null,
            history: [],
            isChatLoading: false,
            chatError: null,
            loadedProject: null,
            loadedProjectActiveTab: 'overview',
        },
        diagnosticsAgent: {
            symptom: '',
            code: '',
            imageData: null,
            isLoading: false,
            error: null,
            diagnosis: null,
        },
        codeInTheWild: {
            view: 'idle',
            imageData: null,
            stream: null,
            error: null,
            isAnalyzing: false,
            workbench: {
                activeTab: 'identify',
                componentName: null,
                analysis: {
                    identify: { content: null, isLoading: false, error: null },
                    pinout: { content: null, isLoading: false, error: null },
                    code: { content: null, isLoading: false, error: null },
                    idea: { content: null, isLoading: false, error: null },
                },
                chat: null,
                chatHistory: [],
                isChatLoading: false,
                chatError: null,
            }
        },
        flashcardGenerator: {
            cards: [],
            isLoading: false,
            error: null,
            isTermListVisible: true,
        },
        conceptExplainer: {
            topic: '',
            explanation: '',
            analogy: '',
            quiz: null,
            isLoading: false,
            isAnalogyLoading: false,
            isQuizLoading: false,
            error: null
        },
        skillTree: {
            nodeStatus: { 'start': 'mastered' },
            modal: {
                isOpen: false,
                nodeId: null,
            }
        },
        certificationHub: {
            view: 'selection',
            selectedExam: null,
            knowledgeLevel: null,
            isLoading: false,
            error: null,
            studyPlan: [],
            examQuestions: [],
            examAnswers: [],
            examScore: null,
            certificateDetails: null,
            remediationContent: null,
            projectSuggestions: null,
        },
        codingTutor: {
            chat: null,
            history: [],
            isLoading: false,
            error: null
        },
        roboConnectHub: {
            port: null,
            reader: null,
            writer: null,
            isConnected: false,
            serialHistory: [],
            sensorData: [],
            isReadingSensor: false,
            error: null,
        },
        simulationArena: {
            view: 'idle',
            challenge: {
                description: '',
                goal: '',
                environment: null
            },
            userCode: `// Welcome to the Simulation Arena!
// Use the robot API to solve the challenge.
// Available commands:
// await robot.moveForward(distance);
// await robot.turnRight(degrees);
// const distance = await robot.getDistance();

async function solve() {
  // Your code goes here
  await robot.moveForward(2);
  await robot.turnRight(90);
  await robot.moveForward(1);
}
`,
            simulationLog: [],
            error: null,
            isSimStopping: false,
        },
        systemDesignVisualizer: {
            circuit: null,
            interactiveState: {},
        },
        algorithmSolver: {
            explanation: null,
            kinematics: { forward: null },
            armState: { theta1: 0, theta2: 45 }
        },
    },
    language: 'en',
    ui: {
        activeHelpTooltip: null,
        tts: {
            isSpeaking: false,
            currentUtterance: null,
        }
    }
};

// --- UTILITY & HELPER FUNCTIONS ---

/**
 * Gets the current translation object.
 */
const getT = () => translations[appState.language];

/**
 * Creates an HTML element with specified properties and children.
 */
function createElement(
    tag: string,
    props: Partial<Omit<HTMLElement, 'style'>> & { style?: string; [key: string]: any } = {},
    children: (Node | string | null)[] = []
): HTMLElement {
    // A-Frame's custom elements are not in HTMLElementTagNameMap, so we handle them generically.
    const el = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
        if (key === 'style' && typeof value === 'string') {
            el.style.cssText = value;
        } else if (key in el) {
            try {
                (el as any)[key] = value;
            } catch (e) {
                // Fallback for read-only properties or other issues
                el.setAttribute(key, String(value));
            }
        } else {
             if (typeof value === 'object' && value !== null) {
                // For A-Frame components, stringify the object
                 el.setAttribute(key, Object.entries(value).map(([k, v]) => `${k}: ${v}`).join('; '));
            } else {
                el.setAttribute(key, String(value));
            }
        }
    });
    children.forEach(child => {
        if (typeof child === 'string') {
            el.appendChild(document.createTextNode(child));
        } else if (child) {
            el.appendChild(child);
        }
    });
    return el;
}


/**
 * Renders an error message card.
 */
function renderError(message: string): HTMLElement {
    return createElement('div', { className: 'error-card' }, [
        createElement('strong', {}, ['Error: ']),
        message
    ]);
}

/**
 * Renders a placeholder with an icon and text.
 */
function renderPlaceholder(icon: string, text: string): HTMLElement {
    return createElement('div', { className: 'placeholder' }, [
        createElement('div', { className: 'placeholder-icon', innerHTML: icon }),
        createElement('p', {}, [text])
    ]);
}

/**
 * Renders a loader overlay.
 */
function renderLoader(text: string = 'Loading...'): HTMLElement {
    return createElement('div', { className: 'loader-overlay' }, [
        createElement('div', { className: 'loader' }),
        createElement('p', {}, [text])
    ]);
}

/**
 * Copies text to the clipboard and updates a button's state.
 */
function handleCopyToClipboard(text: string, button: HTMLButtonElement) {
    const t = getT();
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerHTML;
        button.textContent = t.buttons.copied;
        button.disabled = true;
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    });
}

/**
 * Converts a file to a base64 string.
 */
function base64EncodeFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string)); // Return the full data URL
        reader.onerror = error => reject(error);
        reader.readAsDataURL(file);
    });
}


/**
 * A simple debouncer function.
 */
function debounce<T extends (...args: any[]) => void>(func: T, delay: number): (...args: Parameters<T>) => void {
    let timeoutId: number | null = null;
    return (...args: Parameters<T>) => {
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        timeoutId = window.setTimeout(() => {
            func(...args);
        }, delay);
    };
}

/**
 * Formats AI text output into vibrant, paragraph-by-paragraph cards.
 */
function formatAIResponseToCards(text: string): HTMLElement {
    const container = createElement('div', { className: 'vibrant-cards-container' });
    const colors = ['blue', 'teal', 'green', 'orange', 'purple', 'pink'];
    // Split by one or more blank lines, which is a good heuristic for paragraphs
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);

    paragraphs.forEach((p, index) => {
        const colorClass = colors[index % colors.length];
        // The AI response is markdown, which is handled by a combination of browser rendering
        // for simple tags and post-render processing for complex things like Mermaid/KaTeX.
        const card = createElement('div', {
            className: `content-card ${colorClass}`,
            innerHTML: p.replace(/\n/g, '<br>') // Basic markdown support for newlines
        });
        container.appendChild(card);
    });
    return container;
}


// --- MODAL RENDERERS ---

function renderProjectHubModal(): HTMLElement | null {
    const t = getT();
    const { reviewModal } = appState.teacher.projectHub;
    if (!reviewModal.isOpen) return null;

    const handleClose = () => {
        appState.teacher.projectHub.reviewModal = { ...appState.teacher.projectHub.reviewModal, isOpen: false, reviewContent: null, error: null };
        renderApp();
    };

    const handleGetAIReview = async (form: HTMLFormElement) => {
        const studentWork = (form.querySelector('textarea[name="student-work"]') as HTMLTextAreaElement)?.value;
        if (!studentWork.trim()) return;

        const modalState = appState.teacher.projectHub.reviewModal;
        modalState.isLoading = true;
        modalState.error = null;
        renderApp();

        const prompt = `
            You are an encouraging and constructive robotics educator. A student named ${reviewModal.studentName} has submitted their work for the project "${reviewModal.projectTitle}".
            Here is their submission:
            ---
            ${studentWork}
            ---
            Please provide a code review and overall feedback. Focus on what they did well and offer specific, actionable suggestions for improvement. Structure your feedback into "Strengths" and "Areas for Improvement".
        `;

        try {
            const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
            modalState.reviewContent = response.text;
        } catch (e) {
            console.error("AI Review failed:", e);
            modalState.error = "Failed to get an AI review.";
        } finally {
            modalState.isLoading = false;
            renderApp();
        }
    };

    return createElement('div', { className: 'modal-overlay', onclick: (e) => { if (e.target === e.currentTarget) handleClose(); } }, [
        createElement('div', { className: 'modal-content large' }, [
            createElement('div', { className: 'modal-header' }, [
                createElement('h3', {}, [`${t.misc.projectHubReviewFor} ${reviewModal.studentName} - ${reviewModal.projectTitle}`]),
                createElement('button', { type: 'button', className: 'modal-close-btn', onclick: handleClose, innerHTML: `&times;` })
            ]),
            createElement('div', { className: 'modal-body review-modal-body' }, [
                createElement('div', { className: 'review-input-panel' }, [
                    createElement('form', { onsubmit: (e) => { e.preventDefault(); handleGetAIReview(e.target as HTMLFormElement); } }, [
                        createFormElement('student-work', 'projectHubReviewWork', 'textarea', { placeholder: t.placeholders.projectHubStudentWork, rows: 15 }),
                        createElement('button', { type: 'submit', className: 'primary', disabled: reviewModal.isLoading }, [
                            reviewModal.isLoading ? t.buttons.submitting : t.buttons.getReview
                        ])
                    ])
                ]),
                createElement('div', { className: 'review-output-panel' }, [
                    reviewModal.isLoading ? renderLoader(t.misc.projectHubReviewing) :
                    reviewModal.error ? renderError(reviewModal.error) :
                    reviewModal.reviewContent ? formatAIResponseToCards(reviewModal.reviewContent) :
                    renderPlaceholder('🤖', 'The AI-generated review will appear here.')
                ])
            ]),
        ])
    ]);
}

function renderShowcaseModal(): HTMLElement | null {
    const t = getT();
    const { showcaseModal } = appState.student;
    if (!showcaseModal.isOpen || !showcaseModal.item) return null;

    const handleClose = () => {
        appState.student.showcaseModal.isOpen = false;
        renderApp();
    };

    return createElement('div', { className: 'modal-overlay', onclick: (e) => { if (e.target === e.currentTarget) handleClose() } }, [
        createElement('div', { className: 'modal-content' }, [
             createElement('div', { className: 'modal-header' }, [
                createElement('h3', {}, [showcaseModal.item.title]),
                createElement('button', { className: 'modal-close-btn', onclick: handleClose, innerHTML: `&times;` })
            ]),
             createElement('div', { className: 'modal-body' }, [
                 createElement('p', {}, [showcaseModal.item.content]),
                 createElement('div', { className: 'card-footer' }, [
                    createElement('span', { className: 'source-tag' }, [showcaseModal.item.sourceTool]),
                    createElement('span', { className: 'date-tag' }, [showcaseModal.item.date])
                ])
            ]),
        ])
    ]);
}

function renderSkillTreeModal(): HTMLElement | null {
    const t = getT();
    const { isOpen, nodeId } = appState.student.skillTree.modal;
    if (!isOpen || !nodeId) return null;

    const node = SKILL_TREE_DATA.find(n => n.id === nodeId);
    if (!node) return null;

    const status = appState.student.skillTree.nodeStatus[nodeId] || 'locked';
    const canUnlock = status === 'locked' &&
        appState.student.xp >= node.xpCost &&
        node.prerequisites.every(p => appState.student.skillTree.nodeStatus[p] === 'mastered');

    const handleUnlock = () => {
        if (canUnlock) {
            appState.student.xp -= node.xpCost;
            appState.student.skillTree.nodeStatus[nodeId] = 'mastered'; // Auto-master for simplicity
            appState.student.skillTree.modal.isOpen = false;
            renderApp();
        }
    };

    const handleClose = () => {
        appState.student.skillTree.modal.isOpen = false;
        renderApp();
    };

    return createElement('div', { className: 'modal-overlay', onclick: (e) => { if (e.target === e.currentTarget) handleClose() } }, [
        createElement('div', { className: 'modal-content' }, [
            createElement('div', { className: 'modal-header' }, [
                createElement('h3', {}, [node.name]),
                createElement('button', { className: 'modal-close-btn', onclick: handleClose, innerHTML: `&times;` })
            ]),
            createElement('div', { className: 'modal-body' }, [
                createElement('p', {}, [node.description]),
                createElement('div', { className: 'skill-details' }, [
                    createElement('span', {}, [`${t.misc.cost}: ${node.xpCost} ${t.misc.xp}`]),
                    createElement('span', {}, [`${t.misc.status}: ${t.misc[status]}`])
                ]),
                node.prerequisites.length > 0 ? createElement('div', {}, [
                    createElement('strong', {}, [`${t.misc.prerequisites}: `]),
                    node.prerequisites.map(p => SKILL_TREE_DATA.find(n => n.id === p)?.name).join(', ')
                ]) : null,
            ]),
            createElement('div', { className: 'modal-footer' }, [
                status === 'locked' ? createElement('button', {
                    className: 'primary',
                    disabled: !canUnlock,
                    onclick: handleUnlock
                }, [t.buttons.unlock]) : null
            ])
        ])
    ]);
}

function renderBountySubmissionModal(): HTMLElement | null {
    const t = getT();
    const { submissionModalOpen, selectedBountyId } = appState.student.challengeBoard;
    if (!submissionModalOpen || !selectedBountyId) return null;

    const bounty = appState.teacher.challengeBoard.bounties.find(b => b.id === selectedBountyId);
    if (!bounty) return null;

    const handleClose = () => {
        appState.student.challengeBoard.submissionModalOpen = false;
        renderApp();
    }
    
    const handleSubmit = (e: Event) => {
        e.preventDefault();
        const select = (e.target as HTMLFormElement).querySelector('select') as HTMLSelectElement;
        const portfolioItemId = select.value;
        if(portfolioItemId) {
            bounty.submissions.push({
                studentId: 'student-1', // In a real app, this would be the logged-in user's ID
                portfolioItemId,
                status: 'pending'
            });
            handleClose();
        }
    }

    const eligiblePortfolioItems = appState.student.portfolio;

    return createElement('div', { className: 'modal-overlay', onclick: (e) => { if (e.target === e.currentTarget) handleClose() } }, [
        createElement('div', { className: 'modal-content' }, [
            createElement('form', { onsubmit: handleSubmit }, [
                 createElement('div', { className: 'modal-header' }, [
                    createElement('h3', {}, [`${t.buttons.submitSolution} for "${bounty.title}"`]),
                    createElement('button', { type: 'button', className: 'modal-close-btn', onclick: handleClose, innerHTML: `&times;` })
                ]),
                createElement('div', { className: 'modal-body' }, [
                    eligiblePortfolioItems.length > 0 ?
                     createFormElement('portfolio-item-select', 'selectItem' as any, 'select', {
                        choices: Object.fromEntries(eligiblePortfolioItems.map(item => [item.id, item.title]))
                    }) :
                    createElement('p', {}, ["You have no items in your portfolio to submit."])
                ]),
                createElement('div', { className: 'modal-footer' }, [
                    createElement('button', { type: 'submit', className: 'primary', disabled: eligiblePortfolioItems.length === 0 }, [t.buttons.submit])
                ])
            ])
        ])
    ]);
}


// --- STATE MANAGEMENT ---

/**
 * Main render function to update the entire UI based on the appState.
 */
const renderApp = () => {
    const root = document.getElementById('root');
    if (!root) return;

    // Set language and direction
    document.documentElement.lang = appState.language;
    document.documentElement.dir = appState.language === 'ar' ? 'rtl' : 'ltr';

    // Clear the root and rebuild
    root.innerHTML = '';
    const container = createElement('div', { className: 'container' });
    
    // Header
    const header = renderHeader();
    
    // Main Content
    const mainContent = createElement('div', { className: 'main-content' });
    const suiteSwitcher = renderSuiteSwitcher();
    const teacherSuite = renderSuite('teacher');
    const studentSuite = renderSuite('student');

    // Modals
    const projectHubModal = renderProjectHubModal();
    const showcaseModal = renderShowcaseModal();
    const skillTreeModal = renderSkillTreeModal();
    const bountySubmissionModal = renderBountySubmissionModal();

    mainContent.append(suiteSwitcher, teacherSuite, studentSuite);
    container.append(header, mainContent);
    if (projectHubModal) container.append(projectHubModal);
    if (showcaseModal) container.append(showcaseModal);
    if (skillTreeModal) container.append(skillTreeModal);
    if (bountySubmissionModal) container.append(bountySubmissionModal);
    
    root.appendChild(container);

    // Post-render actions (for libraries that need rendered elements)
    postRender();
};

/**
 * Function to handle tasks that must run after the DOM is updated.
 */
function postRender() {
    // Render Mermaid diagrams
    document.querySelectorAll('.mermaid').forEach(el => {
        if (el instanceof HTMLElement && !el.dataset.rendered) {
            try {
                // Ensure unique ID for each render
                const id = `mermaid-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
                el.dataset.rendered = 'true'; // Set rendered before async call
                mermaid.render(id, el.textContent || '', (svgCode: string) => {
                    el.innerHTML = svgCode;
                });
            } catch (e) {
                console.error("Mermaid rendering failed:", e);
                el.innerHTML = `Error rendering diagram.`;
            }
        }
    });

    // Render MathJax/KaTeX
    const mathElements = document.querySelectorAll('.math-content, .content-card');
    if (mathElements.length > 0 && (window as any).renderMathInElement) {
        mathElements.forEach(el => {
             if (el instanceof HTMLElement && !el.dataset.rendered) {
                renderMathInElement(el, {
                    delimiters: [
                        {left: '$$', right: '$$', display: true},
                        {left: '$', right: '$', display: false},
                        {left: '\\(', right: '\\)', display: false},
                        {left: '\\[', right: '\\]', display: true}
                    ],
                    throwOnError: false
                });
                el.dataset.rendered = 'true';
             }
        });
    }

    // Scroll chat windows and serial monitors to the bottom
    const scrollableElements = document.querySelectorAll('.chat-messages, .serial-monitor-content, .sim-log');
    scrollableElements.forEach(el => {
        el.scrollTop = el.scrollHeight;
    });
}

// --- EVENT HANDLERS ---

function handleSuiteChange(suite: 'teacher' | 'student') {
    appState.activeSuite = suite;
    renderApp();
}

function handleTabChange(suite: 'teacher' | 'student', tab: string) {
    appState[suite].activeTab = tab;
    // Reset other tool states if needed
    renderApp();
}

function handleLanguageChange(lang: 'en' | 'ar') {
    appState.language = lang;
    renderApp();
}


// --- UI RENDERING COMPONENTS ---

function renderHeader(): HTMLElement {
    const t = getT();
    return createElement('header', { className: 'header' }, [
        createElement('div', { className: 'header-left' }, [
            createElement('h1', {}, [t.header.title]),
            createElement('p', {}, [t.header.subtitle])
        ]),
        createElement('div', { className: 'header-right' }, [
            appState.activeSuite === 'student' ? createElement('div', { className: 'xp-counter' }, [
                'XP: ',
                createElement('span', {}, [String(appState.student.xp)])
            ]) : null,
            createElement('div', { className: 'lang-switcher' }, [
                createElement('button', {
                    className: `lang-btn ${appState.language === 'en' ? 'active' : ''}`,
                    onclick: () => handleLanguageChange('en')
                }, ['EN']),
                createElement('button', {
                    className: `lang-btn ${appState.language === 'ar' ? 'active' : ''}`,
                    onclick: () => handleLanguageChange('ar')
                }, ['AR'])
            ])
        ])
    ]);
}

function renderSuiteSwitcher(): HTMLElement {
    const t = getT();
    return createElement('div', { className: 'suite-switcher' }, [
        createElement('button', {
            className: `suite-btn ${appState.activeSuite === 'teacher' ? 'active' : ''}`,
            onclick: () => handleSuiteChange('teacher')
        }, [t.suites.teacher]),
        createElement('button', {
            className: `suite-btn ${appState.activeSuite === 'student' ? 'active' : ''}`,
            onclick: () => handleSuiteChange('student')
        }, [t.suites.student])
    ]);
}

function renderSuite(suiteName: 'teacher' | 'student'): HTMLElement {
    const t = getT();
    const suiteState = appState[suiteName];
    const suiteTabs = t.tabs as Record<string, string>;
    const relevantTabs = suiteName === 'teacher' ? EDUCATOR_TABS : LEARNER_TABS;

    const tabButtons = relevantTabs.map(key =>
        createElement('button', {
            className: `tab-btn ${suiteState.activeTab === key ? 'active' : ''}`,
            onclick: () => handleTabChange(suiteName, key)
        }, [suiteTabs[key as keyof typeof t.tabs]])
    );

    const tabContainer = createElement('div', { className: 'tab-container' }, tabButtons);
    
    const suiteContainer = createElement('div', {
        className: `suite-container ${appState.activeSuite === suiteName ? 'active' : ''}`
    }, [tabContainer]);

    // Render active tab content
    const activeTabKey = suiteState.activeTab;
    const toolRenderer = toolRenderers[activeTabKey as keyof typeof toolRenderers];
    
    if (toolRenderer) {
        const tabPane = toolRenderer();
        suiteContainer.appendChild(tabPane);
    }

    return suiteContainer;
}

function renderSlider(id: string, labelText: string, min: number, max: number, value: number, onInput: (value: number) => void): HTMLElement {
    const container = createElement('div', { className: 'slider-group' });
    const label = createElement('label', { htmlFor: id }, [`${labelText} ${value}°`]);
    const slider = createElement('input', {
        type: 'range',
        id,
        min: String(min),
        max: String(max),
        value: String(value),
    }) as HTMLInputElement;

    slider.oninput = (e) => {
        const newValue = parseInt((e.target as HTMLInputElement).value, 10);
        label.textContent = `${labelText} ${newValue}°`;
        onInput(newValue);
    };

    container.append(label, slider);
    return container;
}


// --- DYNAMIC FORM BUILDER ---

type LabelKey = keyof typeof translations['en']['labels'];

const createFormElement = (id: string, labelKey: LabelKey, type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number' | 'file', options: any = {}) => {
    const t = getT();
    const wrapper = createElement('div', { className: 'form-group' });
    const label = createElement('label', { htmlFor: id }, [t.labels[labelKey]]);
    let input;

    switch (type) {
        case 'textarea':
            input = createElement('textarea', { id, name: id, rows: options.rows || 5, placeholder: options.placeholder || '', value: options.value || '' });
            break;
        case 'select':
            input = createElement('select', { id, name: id });
            Object.entries(options.choices).forEach(([value, text]) => {
                input.appendChild(createElement('option', { value }, [text as string]));
            });
            break;
        case 'number':
             input = createElement('input', { type: 'number', id, name: id, placeholder: options.placeholder || '', min: options.min, max: options.max, value: options.value });
             break;
        case 'file':
            input = createElement('input', { type: 'file', id, name: id, accept: options.accept || '' });
            break;
        case 'checkbox':
            const checkWrapper = createElement('div', {className: `checkbox-group ${options.inline ? 'single-line' : ''}`});
            if(options.choices) { // Group of checkboxes
                 Object.entries(options.choices).forEach(([value, text]) => {
                    const checkLabel = createElement('label', {}, [
                        createElement('input', { type: 'checkbox', name: id, value }),
                        text as string
                    ]);
                    checkWrapper.appendChild(checkLabel);
                });
                wrapper.append(label, checkWrapper);
                return wrapper;
            } else { // Single checkbox
                 const checkLabel = createElement('label', {className: 'sub-label'}, [
                    createElement('input', { type: 'checkbox', id, name: id }),
                    t.labels[labelKey]
                ]);
                 return checkLabel;
            }
        default:
            input = createElement('input', { type, id, name: id, placeholder: options.placeholder || '', value: options.value || '' });
    }

    wrapper.append(label, input);
    return wrapper;
};

// --- GENERIC FORM & OUTPUT RENDERER ---
/**
 * A generic renderer for simple tools that have a form and a text output.
 */
function createGenericToolRenderer(
    suite: 'teacher' | 'student',
    toolKey: keyof typeof translations['en']['tabs'],
    createFormContent: (fieldset: HTMLElement) => void,
    getPrompt: (formValues: Record<string, any>) => string,
    outputPlaceholderIcon: string = '💡',
    outputPlaceholderText: string = 'Your generated content will appear here.'
): () => HTMLElement {
    return () => {
        const t = getT();
        const state = appState[suite];
        const toolState = state as any; // To access isLoading, errors, outputs by key

        // Form Panel
        const form = createElement('form', {
            className: 'form-container',
            onsubmit: async (e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const formValues: { [key: string]: string | string[] } = {};
                 (e.target as HTMLFormElement).querySelectorAll('input[name], select[name], textarea[name]').forEach((el: any) => {
                    if(el.type === 'checkbox') {
                         if(el.checked) {
                            if(!formValues[el.name]) formValues[el.name] = [];
                            (formValues[el.name] as string[]).push(el.value);
                         }
                    } else {
                        formValues[el.name] = el.value;
                    }
                });

                const prompt = getPrompt(formValues);

                toolState.isLoading[toolKey] = true;
                toolState.errors[toolKey] = null;
                renderApp();

                try {
                    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
                    toolState.outputs[toolKey] = response.text;
                } catch (error) {
                    console.error(`Error in ${toolKey}:`, error);
                    toolState.errors[toolKey] = `An error occurred. Please try again.`;
                } finally {
                    toolState.isLoading[toolKey] = false;
                    renderApp();
                }
            }
        });

        const fieldset = createElement('fieldset', {});
        const legend = createElement('legend', {}, [createElement('h3', {}, [t.tabs[toolKey]])]);
        fieldset.appendChild(legend);

        createFormContent(fieldset as HTMLFieldSetElement); // Populate the form

        const submitButton = createElement('button', {
            type: 'submit',
            className: 'primary',
            disabled: toolState.isLoading[toolKey]
        }, [toolState.isLoading[toolKey] ? t.buttons.generating : t.buttons.generate]);
        fieldset.appendChild(submitButton);

        form.appendChild(fieldset);
        const formPanel = createElement('div', { className: 'form-panel-wrapper' }, [form]);

        // Output Panel
        const outputContainer = createElement('div', { className: 'output-container' });
        if (toolState.isLoading[toolKey]) {
            outputContainer.appendChild(renderLoader(t.misc.loadingContent));
        } else if (toolState.errors[toolKey]) {
            outputContainer.appendChild(renderError(toolState.errors[toolKey]!));
        } else if (toolState.outputs[toolKey]) {
            const formattedOutput = formatAIResponseToCards(toolState.outputs[toolKey]);
            const outputWrapper = createElement('div', { className: 'generated-content-wrapper' });
            outputWrapper.appendChild(formattedOutput);
            outputContainer.appendChild(outputWrapper);
        } else {
            outputContainer.appendChild(renderPlaceholder(outputPlaceholderIcon, outputPlaceholderText));
        }

        return createElement('div', { className: 'tab-pane active' }, [formPanel, outputContainer]);
    };
}

// --- CHAT TOOL RENDERER ---
function createChatToolRenderer(
    suite: 'teacher' | 'student',
    toolKey: keyof AppState['teacher'] | keyof AppState['student'],
    systemInstruction: string,
    placeholderKey: keyof typeof translations['en']['placeholders']
): () => HTMLElement {
    return () => {
        const t = getT();
        const state = (appState[suite] as any)[toolKey];

        // Initialize chat on first render if it doesn't exist
        if (!state.chat) {
            state.chat = ai.chats.create({
                model: 'gemini-2.5-flash',
                history: systemInstruction ? [{ role: 'user', parts: [{ text: `SYSTEM_INSTRUCTION: ${systemInstruction}` }] }, { role: 'model', parts: [{ text: 'OK' }] }] : []
            });
        }

        const handleChatSubmit = async (e: Event) => {
            e.preventDefault();
            const form = e.target as HTMLFormElement;
            const textarea = form.querySelector('textarea');
            if (!textarea) return;
            const message = textarea.value;

            if (!message.trim() || state.isLoading) return;

            state.isLoading = true;
            state.history.push({ role: 'user', parts: [{ text: message }] });
            form.reset();
            textarea.style.height = 'auto'; // Reset height
            renderApp();

            try {
                const response = await state.chat.sendMessage({ message });
                state.history.push({ role: 'model', parts: [{ text: response.text }] });
            } catch (error) {
                console.error(`Error in ${toolKey}:`, error);
                state.history.push({ role: 'model', parts: [{ text: 'Sorry, an error occurred. Please try again.' }] });
            } finally {
                state.isLoading = false;
                renderApp();
            }
        };
        
        const chatContainer = createElement('div', { className: 'interactive-tutor-container' });

        const messages = createElement('div', { className: 'chat-messages' });
        state.history.forEach((msg: any) => {
            const bubbleContent = createElement('div', { className: 'ai-bubble-content' });
            if (msg.role === 'model') {
                bubbleContent.appendChild(formatAIResponseToCards(msg.parts[0].text));
            } else {
                bubbleContent.textContent = msg.parts[0].text;
            }

             messages.appendChild(createElement('div', { className: `chat-message ${msg.role === 'user' ? 'user' : 'ai'}`}, [
                 createElement('div', { className: `${msg.role === 'user' ? 'user-bubble' : 'ai-bubble-card'}`}, [
                    msg.role === 'model' ? createElement('div', { className: 'ai-bubble-header' }, ['AI Assistant']) : null,
                    bubbleContent
                 ].filter(Boolean) as Node[])
            ]));
        });

        if (state.isLoading) {
            messages.appendChild(
                createElement('div', { className: 'chat-message ai'}, [
                     createElement('div', { className: 'ai-bubble-card'}, [
                        createElement('div', { className: 'ai-bubble-header' }, ['AI Assistant']),
                        createElement('div', { className: 'ai-bubble-content' }, [renderLoader('Thinking...')])
                     ])
                ])
            );
        }

        const form = createElement('form', { className: 'chat-input-form', onsubmit: handleChatSubmit });
        const textarea = createElement('textarea', {
            name: 'message',
            placeholder: t.placeholders[placeholderKey],
            oninput: (e: any) => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }
        });
        const submitButton = createElement('button', { type: 'submit' }, []);
        submitButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;
        
        form.append(createElement('div', {className: 'chat-input-wrapper'}, [textarea]), submitButton);
        
        chatContainer.append(messages, form);

        const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
        const outputContainer = createElement('div', { className: 'output-container' }, [chatContainer]);
        tabPane.appendChild(outputContainer);
        
        return tabPane;
    }
}


// --- TOOL SPECIFIC HANDLERS & RENDERERS ---

async function handleGeneratePortfolioWebsite() {
    const state = appState.student.portfolioGenerator;
    const portfolioItems = appState.student.portfolio;

    if (portfolioItems.length === 0) return;

    state.isGenerating = true;
    state.error = null;
    state.generatedHtml = null;
    renderApp();

    const prompt = `
        You are an expert web developer. Create a single, complete, self-contained HTML file for a student's project portfolio website.
        The student's name is "Robotics Innovator".
        Here are the portfolio items in JSON format:
        ${JSON.stringify(portfolioItems)}

        **Requirements:**
        1.  The HTML must be fully self-contained. Use inline CSS within a <style> tag in the <head>. Do not use external files or JavaScript.
        2.  The design should be clean, modern, and professional. Use a two-column layout for the projects.
        3.  Include a header with the student's name and a short bio: "Exploring the intersection of code and hardware.".
        4.  Create a card for each portfolio item, displaying its title, content, source tool, and date.
        5.  Use a pleasant color palette.
        6.  The entire output must be only the HTML code, starting with <!DOCTYPE html>.
    `;

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
        // Clean up markdown fences if AI includes them
        state.generatedHtml = response.text.replace(/^```html\n?/, '').replace(/```$/, '');
    } catch (e) {
        console.error("Portfolio generation failed:", e);
        state.error = "Failed to generate the website. Please try again.";
    } finally {
        state.isGenerating = false;
        renderApp();
    }
}

async function handleGenerateProject(fieldset: HTMLFieldSetElement) {
    const state = appState.teacher.projectHub;
    const theme = (fieldset.querySelector('#project-theme') as HTMLInputElement).value;
    const difficulty = (fieldset.querySelector('#project-difficulty') as HTMLSelectElement).value;

    if (!theme) return;

    state.isGeneratingProject = true;
    state.error = null;
    renderApp();

    const prompt = `
        Generate a robotics project idea for a student.
        Theme: "${theme}"
        Difficulty: "${difficulty}"
        Provide a unique, engaging title and a short, one-paragraph project description.
        Respond in JSON format with two keys: "title" and "description".
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: 'application/json' }
        });
        const projectData = JSON.parse(response.text);

        if (projectData.title && projectData.description) {
            const newProject: Project = {
                id: `project-${Date.now()}`,
                title: projectData.title,
                description: projectData.description,
                difficulty,
                theme,
            };
            state.projects.push(newProject);
        } else {
            throw new Error("Invalid JSON structure received.");
        }
    } catch (e) {
        console.error("Project generation failed:", e);
        state.error = "Failed to generate project. Please try again.";
    } finally {
        state.isGeneratingProject = false;
        renderApp();
    }
}

function handleAssignProject(studentId: string, projectId: string) {
    appState.teacher.projectHub.assignments.push({ studentId, projectId });
    renderApp();
}

function handleOpenReviewModal(assignment: Assignment) {
    const { projectHub } = appState.teacher;
    const student = projectHub.students.find(s => s.id === assignment.studentId);
    const project = projectHub.projects.find(p => p.id === assignment.projectId);

    if (student && project) {
        projectHub.reviewModal = {
            isOpen: true,
            isLoading: false,
            assignment,
            studentName: student.name,
            projectTitle: project.title,
            reviewContent: null,
            error: null,
        };
        renderApp();
    }
}


// --- INSIGHT DASHBOARD SPECIFIC FUNCTIONS ---
function renderDashboardGridView(): HTMLElement {
    const t = getT();
    const { students } = appState.teacher.projectHub;
    const container = createElement('div', { className: 'dashboard-grid-view' });

    if (students.length === 0) {
        return renderPlaceholder('🧑‍🏫', t.misc.dashboardPlaceholder);
    }

    const grid = createElement('div', { className: 'dashboard-grid' });
    students.forEach(student => {
        const card = createElement('div', { className: 'student-card' }, [
            createElement('h4', {}, [student.name]),
            createElement('div', { className: 'student-card-stats' }, [
                createElement('div', { className: 'stat-item' }, [
                    createElement('span', { className: 'stat-value' }, [String(student.simulatedBadges.length)]),
                    createElement('span', { className: 'stat-label' }, [t.misc.skillBadges])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('span', { className: 'stat-value' }, [String(student.simulatedPortfolioCount)]),
                    createElement('span', { className: 'stat-label' }, [t.misc.portfolioItems])
                ]),
            ]),
            createElement('button', {
                className: 'secondary',
                onclick: () => {
                    appState.teacher.insightDashboard.view = 'detail';
                    appState.teacher.insightDashboard.selectedStudentId = student.id;
                    renderApp();
                }
            }, [t.buttons.viewDetails])
        ]);
        grid.appendChild(card);
    });

    const alerts = createElement('div', { className: 'dashboard-alerts' }, [
        createElement('h3', {}, [t.misc.earlyInterventionAlerts]),
        createElement('div', { className: 'content-card orange'}, [createElement('p', {}, [t.misc.noAlerts])]) // Placeholder for now
    ]);

    container.append(grid, alerts);
    return container;
}

function renderDashboardDetailView(studentId: string): HTMLElement {
    const t = getT();
    const student = appState.teacher.projectHub.students.find(s => s.id === studentId);
    if (!student) return renderError('Student not found.');

    const container = createElement('div', { className: 'dashboard-detail-view' });
    const backButton = createElement('button', {
        className: 'secondary back-btn',
        onclick: () => {
            appState.teacher.insightDashboard.view = 'grid';
            appState.teacher.insightDashboard.selectedStudentId = null;
            renderApp();
        }
    }, [t.buttons.backToDashboard]);

    const header = createElement('h2', {}, [`${t.misc.studentDetails}: ${student.name}`]);
    
    const contentGrid = createElement('div', { className: 'detail-content-grid' });
    
    const assignedProject = appState.teacher.projectHub.assignments.find(a => a.studentId === studentId);
    const project = assignedProject ? appState.teacher.projectHub.projects.find(p => p.id === assignedProject.projectId) : null;

    contentGrid.append(
        // Assigned Project
        createElement('div', { className: 'detail-card' }, [
            createElement('h4', {}, [t.misc.assignedProject]),
            createElement('div', {className: 'content-card blue'}, [
                createElement('p', {}, [project ? project.title : t.misc.projectHubUnassigned])
            ])
        ]),
        // Skill Badges
        createElement('div', { className: 'detail-card' }, [
            createElement('h4', {}, [t.misc.skillBadges]),
            student.simulatedBadges.length > 0 ?
            createElement('div', { className: 'badge-list' }, student.simulatedBadges.map(badge => 
                createElement('div', { className: `content-card ${badge.style === 'gold' || badge.style === 'diamond' ? 'orange' : 'teal'}`}, [badge.name])
            )) :
            createElement('div', {className: 'content-card purple'}, [createElement('p', {}, ['No badges earned yet.'])])
        ]),
        // Portfolio Items
        createElement('div', { className: 'detail-card' }, [
            createElement('h4', {}, [t.misc.portfolioItems]),
             createElement('div', {className: 'content-card green'}, [createElement('p', {}, [`${student.simulatedPortfolioCount} items created.`])])
        ]),
        // Diagnostics
        createElement('div', { className: 'detail-card' }, [
             createElement('h4', {}, [t.misc.diagnosticsRequests]),
             createElement('div', {className: 'content-card pink'}, [createElement('p', {}, [`${student.diagnosticHistory.length} requests made.`])])
        ])
    );
    
    container.append(backButton, header, contentGrid);
    return container;
}

// --- LANGUAGE ARCHITECT SPECIFIC FUNCTIONS ---
async function handleGenerateBehavior() {
    const state = appState.teacher;
    const { states, transitions } = state.languageArchitect;
    const toolKey = 'languageArchitect';

    if (states.length === 0) return;

    state.isLoading[toolKey] = true;
    state.errors[toolKey] = null;
    renderApp();

    const stateDescriptions = states.map(s => `State ${s.id} ("${s.name}"): ${s.description}`).join('\n');
    const transitionDescriptions = transitions.map(t => `Transition from State ${t.from} to State ${t.to} when: ${t.condition}`).join('\n');

    const prompt = `
        You are a robotics code generator. Create a state machine implementation based on the following definition.

        **States:**
        ${stateDescriptions}

        **Transitions:**
        ${transitionDescriptions}

        **Task:**
        1. Generate the complete Arduino C++ code using a 'switch-case' structure inside the loop() function to implement this state machine. Include placeholder function calls for actions and conditions.
        2. Generate a MermaidJS graph diagram definition ('graph TD') that visually represents this state machine.

        Provide the output in two separate, clearly labeled markdown code blocks: one for "Arduino C++ Code" and one for "Mermaid Diagram".
    `;

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
        state.outputs[toolKey] = response.text;
    } catch (error) {
        console.error(`Error in ${toolKey}:`, error);
        state.errors[toolKey] = `An error occurred. Please try again.`;
    } finally {
        state.isLoading[toolKey] = false;
        renderApp();
    }
}

function handleLaAddState() {
    const { states } = appState.teacher.languageArchitect;
    const newId = (states.length > 0 ? Math.max(...states.map(s => s.id)) : 0) + 1;
    states.push({
        id: newId,
        name: `New State ${newId}`,
        description: 'Robot does something.'
    });
    renderApp();
}

function handleLaAddTransition() {
    const { states, transitions } = appState.teacher.languageArchitect;
    if (states.length < 1) return; // Can't add transition without at least one state
    const newId = (transitions.length > 0 ? Math.max(...transitions.map(t => t.id)) : 0) + 1;
    transitions.push({
        id: newId,
        from: states[0].id,
        to: states.length > 1 ? states[1].id : states[0].id,
        condition: 'Something happens'
    });
    renderApp();
}

function renderLaStateItem(stateItem: BehaviorState): HTMLElement {
    const t = getT();
    const wrapper = createElement('div', { className: 'la-item' });
    const nameInput = createFormElement(`la-state-name-${stateItem.id}`, 'laStateName', 'text', { placeholder: t.placeholders.laStateName, value: stateItem.name });
    const descInput = createFormElement(`la-state-desc-${stateItem.id}`, 'laStateDesc', 'textarea', { placeholder: t.placeholders.laStateDesc, value: stateItem.description, rows: 2 });
    
    wrapper.append(
        nameInput,
        descInput,
        createElement('button', {
            type: 'button',
            className: 'remove-btn',
            onclick: () => {
                const { languageArchitect } = appState.teacher;
                languageArchitect.states = languageArchitect.states.filter(s => s.id !== stateItem.id);
                // Also remove transitions connected to this state
                languageArchitect.transitions = languageArchitect.transitions.filter(t => t.from !== stateItem.id && t.to !== stateItem.id);
                renderApp();
            }
        }, ['×'])
    );
    // Add debounced event listeners to update state
    wrapper.querySelector('input')!.oninput = debounce((e) => stateItem.name = (e.target as HTMLInputElement).value, 300);
    wrapper.querySelector('textarea')!.oninput = debounce((e) => stateItem.description = (e.target as HTMLTextAreaElement).value, 300);

    return wrapper;
}

function renderLaTransitionItem(transitionItem: BehaviorTransition): HTMLElement {
    const t = getT();
    const { states } = appState.teacher.languageArchitect;
    const wrapper = createElement('div', { className: 'la-item' });

    const fromSelect = createFormElement(`la-trans-from-${transitionItem.id}`, 'laFromState', 'select', {
        choices: Object.fromEntries(states.map(s => [s.id, s.name]))
    });
    (fromSelect.querySelector('select') as HTMLSelectElement).value = String(transitionItem.from);
    fromSelect.querySelector('select')!.onchange = (e) => {
        transitionItem.from = parseInt((e.target as HTMLSelectElement).value, 10);
    };

    const toSelect = createFormElement(`la-trans-to-${transitionItem.id}`, 'laToState', 'select', {
        choices: Object.fromEntries(states.map(s => [s.id, s.name]))
    });
    (toSelect.querySelector('select') as HTMLSelectElement).value = String(transitionItem.to);
    toSelect.querySelector('select')!.onchange = (e) => {
        transitionItem.to = parseInt((e.target as HTMLSelectElement).value, 10);
    };

    const conditionInput = createFormElement(`la-trans-cond-${transitionItem.id}`, 'laTransitionDesc', 'text', {
        placeholder: t.placeholders.laTransitionDesc,
        value: transitionItem.condition
    });
    conditionInput.querySelector('input')!.oninput = debounce((e) => transitionItem.condition = (e.target as HTMLInputElement).value, 300);

    wrapper.append(
        fromSelect,
        toSelect,
        conditionInput,
        createElement('button', {
            type: 'button',
            className: 'remove-btn',
            onclick: () => {
                const { transitions } = appState.teacher.languageArchitect;
                appState.teacher.languageArchitect.transitions = transitions.filter(t => t.id !== transitionItem.id);
                renderApp();
            }
        }, ['×'])
    );

    return wrapper;
}

// --- CHALLENGE BOARD SPECIFIC FUNCTIONS ---
async function handleCreateBounty(e: Event) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const title = formData.get('bounty-title') as string;
    const description = formData.get('bounty-desc') as string;
    const xp = parseInt(formData.get('bounty-xp') as string, 10);

    if (!title || !description || isNaN(xp)) return;

    const state = appState.teacher.challengeBoard;
    state.isCreating = true;
    renderApp();

    const newBounty: Bounty = {
        id: `bounty-${Date.now()}`,
        title,
        description,
        xp,
        createdBy: 'Educator',
        submissions: []
    };

    state.bounties.push(newBounty);
    state.isCreating = false;
    form.reset();
    renderApp();
}

function renderBountyCard(bounty: Bounty, suite: 'teacher' | 'student'): HTMLElement {
    const t = getT();
    const container = createElement('div', { className: 'challenge-card' });
    
    container.append(
        createElement('div', { className: 'challenge-header' }, [
            createElement('h4', {}, [bounty.title]),
            createElement('span', { className: 'challenge-xp' }, [`${bounty.xp} ${t.misc.xp}`])
        ]),
        createElement('p', { className: 'challenge-desc' }, [bounty.description])
    );

    if (suite === 'teacher') {
        const submissionsContainer = createElement('div', { className: 'challenge-submissions' });
        submissionsContainer.appendChild(createElement('h5', {}, [t.misc.submissions]));
        if (bounty.submissions.length === 0) {
            submissionsContainer.appendChild(createElement('p', {}, [t.misc.noSubmissions]));
        } else {
            const list = createElement('ul', { className: 'submission-list' });
            bounty.submissions.forEach(sub => {
                const student = appState.teacher.projectHub.students.find(s => s.id === sub.studentId);
                const portfolioItem = appState.student.portfolio.find(p => p.id === sub.portfolioItemId);
                const item = createElement('li', {}, [
                    createElement('span', {}, [`${student?.name || 'Student'} - ${portfolioItem?.title || 'Untitled'}`]),
                    sub.status === 'pending' ?
                    createElement('button', {
                        className: 'secondary approve-btn',
                        onclick: () => {
                            sub.status = 'approved';
                            appState.student.xp += bounty.xp; // Award XP to the current student
                            renderApp();
                        }
                    }, [t.buttons.approve]) :
                    createElement('span', {className: 'status-approved'}, ['Approved'])
                ]);
                list.appendChild(item);
            });
            submissionsContainer.appendChild(list);
        }
        container.appendChild(submissionsContainer);
    } else { // Student view
        const actions = createElement('div', { className: 'challenge-actions' });
        actions.appendChild(
            createElement('button', {
                className: 'primary',
                onclick: () => {
                    appState.student.challengeBoard.selectedBountyId = bounty.id;
                    appState.student.challengeBoard.submissionModalOpen = true;
                    renderApp();
                }
            }, [t.buttons.submitSolution])
        );
        container.appendChild(actions);
    }
    return container;
}


// --- CERTIFICATION HUB SPECIFIC FUNCTIONS ---
async function handleGenerateChExam(form: HTMLFormElement) {
    const state = appState.student.certificationHub;
    const formData = new FormData(form);
    const examTopic = formData.get('ch-exam-select') as string;
    const topicText = (form.querySelector('select[name="ch-exam-select"] option:checked') as HTMLOptionElement)?.textContent;
    
    if(!examTopic) return;

    state.isLoading = true;
    state.selectedExam = topicText || examTopic;
    renderApp();
    
    // In a real app, we'd call AI here. For now, mock questions.
    await new Promise(res => setTimeout(res, 1000)); // simulate network delay

    state.examQuestions = [
        {
            question: `What is the primary function of a resistor in an LED circuit with a ${topicText} board?`,
            options: ["To store charge", "To limit current", "To increase voltage", "To generate light"],
            correctAnswer: "To limit current"
        },
        {
            question: "Which programming language is most commonly used for Arduino?",
            options: ["Python", "JavaScript", "C++", "Java"],
            correctAnswer: "C++"
        },
        {
            question: "What does the `digitalWrite()` function do?",
            options: ["Reads an analog value", "Sets a pin to HIGH or LOW", "Configures a pin as input or output", "Pauses the program"],
            correctAnswer: "Sets a pin to HIGH or LOW"
        }
    ];
    state.examAnswers = new Array(state.examQuestions.length).fill(null);
    state.isLoading = false;
    state.view = 'exam';
    renderApp();
}

function handleChSubmitExam() {
    const state = appState.student.certificationHub;
    let score = 0;
    state.examQuestions.forEach((q, index) => {
        if (state.examAnswers[index] === q.correctAnswer) {
            score++;
        }
    });
    
    state.examScore = Math.round((score / state.examQuestions.length) * 100);
    if (state.examScore >= 70) {
        state.certificateDetails = {
            id: `cert-${Date.now()}`,
            name: "Robotics Student", // In real app, use student name
            course: state.selectedExam!,
            date: new Date().toLocaleDateString(),
            badgeStyle: state.examScore >= 90 ? 'gold' : 'silver'
        };
    }
    state.view = 'results';
    renderApp();
}

function handleChAddToPortfolio() {
    const state = appState.student.certificationHub;
    if (!state.certificateDetails) return;
    
    const { course, date, badgeStyle } = state.certificateDetails;
    const t = getT();

    const newItem: PortfolioItem = {
        id: `portfolio-${Date.now()}`,
        title: `${t.misc.certificateOfCompletion}: ${course}`,
        content: `Achieved a ${badgeStyle} badge for ${course} on ${date}. This demonstrates proficiency in the subject matter.`,
        sourceTool: t.tabs.certificationHub,
        date: new Date().toLocaleDateString(),
        isPublished: false
    };

    appState.student.portfolio.push(newItem);
    renderApp();
}

function renderChSelectionView(): HTMLElement {
    const t = getT();
    const container = createElement('div', { className: 'ch-view' });

    const form = createElement('form', {
        className: 'form-container',
        onsubmit: (e) => {
            e.preventDefault();
            handleGenerateChExam(e.target as HTMLFormElement);
        }
    });

    const providerSelect = createFormElement('ch-exam-provider', 'examProvider', 'select', { choices: t.options.examProvider });
    const examSelect = createFormElement('ch-exam-select', 'examSelect', 'select', { choices: t.options.platforms }); // Default to platforms

    (providerSelect.querySelector('select') as HTMLSelectElement).onchange = (e) => {
        const provider = (e.target as HTMLSelectElement).value as keyof typeof t.options.examProvider;
        const newChoices = t.options[provider as keyof typeof t.options];
        const select = examSelect.querySelector('select')!;
        select.innerHTML = '';
        Object.entries(newChoices).forEach(([value, text]) => {
            select.appendChild(createElement('option', { value }, [text as string]));
        });
    };

    form.append(
        providerSelect,
        examSelect,
        createElement('button', {type: 'submit', className: 'primary'}, [t.buttons.startFinalExam])
    );
    container.appendChild(form);
    return container;
}

function renderChExamView(): HTMLElement {
    const t = getT();
    const state = appState.student.certificationHub;
    const container = createElement('div', { className: 'ch-view' });
    
    const form = createElement('form', {
        className: 'exam-form',
        onsubmit: (e) => { e.preventDefault(); handleChSubmitExam(); }
    });

    state.examQuestions.forEach((q, index) => {
        const questionBlock = createElement('div', { className: 'exam-question-block' });
        questionBlock.appendChild(createElement('p', {}, [`${index + 1}. ${q.question}`]));
        
        const optionsContainer = createElement('div', { className: 'exam-options' });
        q.options.forEach((option: string) => {
            const label = createElement('label', {}, [
                createElement('input', {
                    type: 'radio',
                    name: `question-${index}`,
                    value: option,
                    onchange: () => { state.examAnswers[index] = option; }
                }),
                option
            ]);
            optionsContainer.appendChild(label);
        });
        questionBlock.appendChild(optionsContainer);
        form.appendChild(questionBlock);
    });

    form.appendChild(createElement('button', { type: 'submit', className: 'primary' }, [t.buttons.submit]));
    container.append(
        createElement('h3', {}, [`${t.misc.finalExam}: ${state.selectedExam}`]),
        form
    );
    return container;
}

function renderChResultsView(): HTMLElement {
    const t = getT();
    const state = appState.student.certificationHub;
    const container = createElement('div', { className: 'ch-view results-view' });

    const isPassed = state.examScore! >= 70;
    
    container.append(
        createElement('h3', {}, [t.misc.examResults]),
        createElement('div', { className: `result-card ${isPassed ? 'passed' : 'failed'}` }, [
            createElement('div', {}, [`${t.misc.yourScore}: `, createElement('strong', {}, [`${state.examScore}%`])]),
            createElement('div', {}, [`${t.misc.passingScore}: 70%`]),
            createElement('div', {}, [`${t.misc.status}: `, createElement('strong', {}, [isPassed ? t.misc.passed : t.misc.failed])]),
        ]),
        createElement('p', {}, [isPassed ? t.misc.congratsComplete : t.misc.promptToRetry]),
        createElement('div', { className: 'results-actions' }, [
            isPassed ? createElement('button', {
                className: 'primary',
                onclick: () => { state.view = 'certificate'; renderApp(); }
            }, [t.buttons.viewCertificate]) : null,
            createElement('button', {
                className: 'secondary',
                onclick: () => { state.view = 'selection'; renderApp(); }
            }, [isPassed ? t.buttons.startOver : t.buttons.retakeExam])
        ])
    );
    return container;
}

function renderChBadgeView(): HTMLElement {
    const t = getT();
    const { certificateDetails } = appState.student.certificationHub;
    if (!certificateDetails) return renderError("Certificate details not found.");

    const badgeContainer = createElement('div', { id: 'badge-to-download', className: `badge-container ${certificateDetails.badgeStyle}` });
    badgeContainer.append(
        createElement('div', { className: 'badge-header' }, [t.misc.certificateOfCompletion]),
        createElement('div', { className: 'badge-icon' }, ['🏆']),
        createElement('div', { className: 'badge-line' }, [t.misc.thisCertifiesThat]),
        createElement('h2', { className: 'badge-name' }, [certificateDetails.name]),
        createElement('div', { className: 'badge-line' }, [t.misc.hasSuccessfullyCompleted]),
        createElement('h3', { className: 'badge-course' }, [certificateDetails.course]),
        createElement('div', { className: 'badge-footer' }, [
            createElement('span', {}, [t.misc.dateOfCompletion]),
            createElement('span', {}, [certificateDetails.date])
        ])
    );
    
    const actions = createElement('div', { className: 'badge-actions' }, [
        createElement('button', { className: 'secondary', onclick: () => {
             const element = document.getElementById('badge-to-download')!;
             html2canvas(element).then((canvas: any) => {
                 const imgData = canvas.toDataURL('image/png');
                 const pdf = new jspdf.jsPDF();
                 pdf.addImage(imgData, 'PNG', 0, 0);
                 pdf.save("skill-badge.pdf");
             });
        }}, [t.buttons.downloadPDF]),
        createElement('button', { className: 'primary', onclick: handleChAddToPortfolio }, [t.buttons.addToPortfolio]),
        createElement('button', { className: 'secondary', onclick: () => { appState.student.certificationHub.view = 'selection'; renderApp(); } }, [t.buttons.startOver]),
    ]);

    const container = createElement('div', { className: 'ch-view' });
    container.append(badgeContainer, actions);
    return container;
}

// --- DIAGNOSTICS AGENT SPECIFIC FUNCTIONS ---
async function handleDiagnosticSubmit(form: HTMLFormElement) {
    const state = appState.student.diagnosticsAgent;
    const formData = new FormData(form);
    state.symptom = formData.get('diag-symptom') as string;
    state.code = formData.get('diag-code') as string;

    if (!state.symptom.trim() || !state.code.trim()) {
        state.error = "Please provide both a symptom and your code.";
        renderApp();
        return;
    }

    state.isLoading = true;
    state.error = null;
    state.diagnosis = null;
    renderApp();
    
    const contents: any = { parts: [] };
    const textPart1 = { text: `Act as an expert robotics troubleshooter. A student needs help with their project. Here is the information they provided:\n\n**Symptom:**\n${state.symptom}\n\n` };
    const textPart2 = { text: `**Full Code:**\n\`\`\`\n${state.code}\n\`\`\`\n\n` };
    contents.parts.push(textPart1, textPart2);

    if (state.imageData) {
        const base64Data = state.imageData.data.split(',')[1];
        const imagePart = {
            inlineData: {
                mimeType: state.imageData.type,
                data: base64Data
            }
        };
        contents.parts.push({text: "**Photo of their wiring:**\n"}, imagePart, {text: "\n\nPlease analyze all the provided information (symptom, code, and wiring) and provide a step-by-step diagnosis. Identify potential problems and suggest specific solutions or debugging steps."});
    } else {
        contents.parts.push({text: "Please analyze the symptom and code to provide a step-by-step diagnosis. Identify potential problems and suggest specific solutions or debugging steps."});
    }

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents });
        state.diagnosis = response.text;
        // Add to student's history for dashboard
        const currentStudent = appState.teacher.projectHub.students.find(s => s.id === 'student-1'); // Hardcoded for demo
        if(currentStudent) {
            currentStudent.diagnosticHistory.push({
                timestamp: new Date().toISOString(),
                symptom: state.symptom,
                diagnosis: state.diagnosis,
            });
        }

    } catch (e) {
        console.error("Diagnosis failed:", e);
        state.error = "Failed to get a diagnosis. Please try again.";
    } finally {
        state.isLoading = false;
        renderApp();
    }
}

async function handleDiagnosticImageUpload(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const state = appState.student.diagnosticsAgent;
    try {
        const base64Data = await base64EncodeFile(file);
        state.imageData = {
            name: file.name,
            type: file.type,
            data: base64Data
        };
    } catch (err) {
        state.error = "Failed to load image.";
    } finally {
        renderApp();
    }
}

// --- SKILL TREE SPECIFIC FUNCTIONS ---
function handleOpenSkillTreeModal(nodeId: string) {
    appState.student.skillTree.modal = {
        isOpen: true,
        nodeId: nodeId
    };
    renderApp();
}

// --- NEWLY ADDED HANDLERS ---
async function handleRefinePrompt(form: HTMLFormElement) {
    const t = getT();
    const state = appState.teacher.promptRefiner;
    const formData = new FormData(form);

    const goal = formData.get('prompt-goal') as string;
    const context = formData.get('prompt-context') as string;
    const personaKey = formData.get('prompt-persona') as keyof typeof t.options.promptStudioPersona;
    const formatKey = formData.get('prompt-format') as keyof typeof t.options.promptStudioFormat;
    const persona = t.options.promptStudioPersona[personaKey];
    const format = t.options.promptStudioFormat[formatKey];

    if (!goal) return;

    state.isLoading = true;
    state.error = null;
    state.refinedPrompt = null;
    state.testResponse = null;
    renderApp();

    try {
        // Step 1: Refine the prompt
        const metaPrompt = `
            You are a prompt engineering expert. A user wants to create a high-quality prompt for a large language model. Refine their initial request into an optimized, detailed prompt that is ready to be sent to an AI.

            **User's Goal:** ${goal}
            **Context & Constraints:** ${context}
            **Desired AI Persona:** ${persona}
            **Desired Output Format:** ${format}

            Based on this, generate ONLY the refined prompt itself, with no extra explanation or markdown formatting around it.
        `;
        const refineResponse = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: metaPrompt });
        state.refinedPrompt = refineResponse.text.trim();

        // Step 2: Test the refined prompt
        if (state.refinedPrompt) {
            const testResponse = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: state.refinedPrompt });
            state.testResponse = testResponse.text.trim();
        } else {
            throw new Error("Failed to generate a refined prompt.");
        }

    } catch (e) {
        console.error("Prompt refinement failed:", e);
        state.error = "Failed to refine prompt. Please try again.";
    } finally {
        state.isLoading = false;
        renderApp();
    }
}

async function handleRdhGenerateDesign(form: HTMLFormElement, setState: (newState: Partial<any>) => void) {
    const t = getT();
    const formData = new FormData(form);
    const description = formData.get('rdh-desc') as string;
    const budget = formData.get('rdh-budget') as string;
    const experience = formData.get('rdh-exp') as string;

    if (!description) return;

    setState({ stage: 'generating', error: null });

    const designSchema = {
        type: Type.OBJECT,
        properties: {
            designPhilosophy: { type: Type.STRING, description: "A paragraph explaining the core design choices and approach for the robot." },
            billOfMaterials: {
                type: Type.ARRAY,
                description: "A list of necessary electronic and mechanical components.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        component: { type: Type.STRING, description: "Name of the component (e.g., 'Arduino Uno', '5V Servo Motor')." },
                        category: { type: Type.STRING, description: "Category of the component (e.g., 'Microcontroller', 'Actuator', 'Sensor')." },
                        justification: { type: Type.STRING, description: "A brief reason for choosing this component." },
                    },
                    required: ['component', 'category', 'justification']
                },
            },
            systemDiagram: { type: Type.STRING, description: "A MermaidJS graph definition ('graph TD') showing how the main components connect." },
            wiringGuide: {
                type: Type.ARRAY,
                description: "A step-by-step wiring list.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        fromComponent: { type: Type.STRING },
                        fromPin: { type: Type.STRING },
                        toComponent: { type: Type.STRING },
                        toPin: { type: Type.STRING },
                    },
                    required: ['fromComponent', 'fromPin', 'toComponent', 'toPin']
                },
            },
            starterCode: { type: Type.STRING, description: "Well-commented Arduino C++ starter code to make the robot function." },
            assemblyAndDelivery: {
                type: Type.OBJECT,
                description: "Guidelines for building and presenting the project.",
                properties: {
                    steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Numbered list of assembly steps." },
                    precautions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key safety warnings." },
                    testing: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A plan to test the robot's functionality." },
                    delivery: { type: Type.ARRAY, items: { type: Type.STRING }, description: "How the final project should be presented or delivered." },
                    performance: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key metrics to evaluate the robot's success." },
                },
                 required: ['steps', 'precautions', 'testing', 'delivery', 'performance']
            }
        },
        required: ['designPhilosophy', 'billOfMaterials', 'systemDiagram', 'wiringGuide', 'starterCode', 'assemblyAndDelivery']
    };

    const prompt = `
        You are a senior robotics engineer. Design a complete robotics project for a student based on their request.
        **Student's Description:** "${description}"
        **Budget Level:** ${budget}
        **Student's Experience Level:** ${experience}

        Generate a comprehensive design plan. Ensure the components selected are appropriate for the budget and experience level. The design must be coherent and practical.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: designSchema
            }
        });
        const designData = JSON.parse(response.text);
        
        const suite = appState.activeSuite;
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            history: [
                { role: 'user', parts: [{ text: `SYSTEM_INSTRUCTION: You are a robotics design assistant. The user has an initial design for a robot meant to: "${description}". The full design is: ${JSON.stringify(designData)}. Help them refine it by answering questions or making modifications to the code, BOM, etc. When asked to modify, provide only the updated section.` }] },
                { role: 'model', parts: [{ text: 'OK, I am ready to assist with the design.' }] }
            ]
        });

        setState({
            stage: 'result',
            design: designData,
            chat: chat,
            history: []
        });
    } catch (e) {
        console.error("Design generation failed:", e);
        setState({
            stage: 'chooser',
            error: "Failed to generate the robot design. The model may have produced an invalid structure. Please try again with a clearer description."
        });
    }
}

function handleRdhFileLoad(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const text = e.target?.result as string;
            const projectData = JSON.parse(text);
            const suite = appState.activeSuite;
            appState[suite].roboticDesignToolkit.loadedProject = projectData;
            appState[suite].roboticDesignToolkit.stage = 'loaded';
            appState[suite].roboticDesignToolkit.error = null;
        } catch (error) {
            const suite = appState.activeSuite;
            appState[suite].roboticDesignToolkit.error = "Failed to parse JSON file.";
            appState[suite].roboticDesignToolkit.stage = 'chooser';
        } finally {
            renderApp();
        }
    };
    reader.onerror = () => {
         const suite = appState.activeSuite;
         appState[suite].roboticDesignToolkit.error = "Failed to read file.";
         appState[suite].roboticDesignToolkit.stage = 'chooser';
         renderApp();
    };
    reader.readAsText(file);
}

function renderRdhResultContent(design: Design, activeTab: AppState['teacher']['roboticDesignToolkit']['activeTab']): HTMLElement {
    const t = getT();
    const container = createElement('div', { className: 'rdh-content-pane' });

    switch (activeTab) {
        case 'overview':
            container.append(
                createElement('h3', {}, ['Design Philosophy']),
                createElement('p', {}, [design.designPhilosophy])
            );
            break;
        case 'bom':
            container.append(
                createElement('h3', {}, ['Bill of Materials']),
                createElement('table', { className: 'data-table' }, [
                    createElement('thead', {}, [
                        createElement('tr', {}, [
                            createElement('th', {}, ['Component']),
                            createElement('th', {}, ['Category']),
                            createElement('th', {}, ['Justification']),
                        ])
                    ]),
                    createElement('tbody', {}, design.billOfMaterials.map(item =>
                        createElement('tr', {}, [
                            createElement('td', {}, [item.component]),
                            createElement('td', {}, [item.category]),
                            createElement('td', {}, [item.justification]),
                        ])
                    ))
                ])
            );
            break;
        case 'wiring':
            container.append(
                createElement('h3', {}, ['System Diagram']),
                createElement('div', { className: 'mermaid', textContent: design.systemDiagram }),
                createElement('h3', { style: 'margin-top: 1.5rem;' }, ['Wiring Guide']),
                 createElement('table', { className: 'data-table' }, [
                    createElement('thead', {}, [
                        createElement('tr', {}, [
                            createElement('th', {}, ['From Component']),
                            createElement('th', {}, ['From Pin']),
                            createElement('th', {}, ['To Component']),
                            createElement('th', {}, ['To Pin']),
                        ])
                    ]),
                    createElement('tbody', {}, design.wiringGuide.map(wire =>
                        createElement('tr', {}, [
                            createElement('td', {}, [wire.fromComponent]),
                            createElement('td', {}, [wire.fromPin]),
                            createElement('td', {}, [wire.toComponent]),
                            createElement('td', {}, [wire.toPin]),
                        ])
                    ))
                ])
            );
            break;
        case 'code':
            container.append(
                createElement('h3', {}, ['Starter Code (Arduino C++)']),
                 createElement('div', { className: 'code-block-container' }, [
                    createElement('pre', {}, [createElement('code', {}, [design.starterCode])]),
                    createElement('button', {
                        className: 'secondary copy-btn',
                        onclick: (e) => handleCopyToClipboard(design.starterCode, e.currentTarget as HTMLButtonElement)
                    }, [t.buttons.copy])
                ])
            );
            break;
        case 'assembly':
            const { steps, precautions, testing, delivery, performance } = design.assemblyAndDelivery;
            container.append(
                createElement('h3', {}, [t.misc.assemblySteps]),
                createElement('ol', {}, steps.map(s => createElement('li', {}, [s]))),
                createElement('h3', {}, [t.misc.assemblyPrecautions]),
                createElement('ul', {}, precautions.map(p => createElement('li', {}, [p]))),
                createElement('h3', {}, [t.misc.assemblyTesting]),
                createElement('ul', {}, testing.map(p => createElement('li', {}, [p]))),
                createElement('h3', {}, [t.misc.assemblyDelivery]),
                createElement('ul', {}, delivery.map(p => createElement('li', {}, [p]))),
                createElement('h3', {}, [t.misc.assemblyPerformance]),
                createElement('ul', {}, performance.map(p => createElement('li', {}, [p])))
            );
            break;
    }
    return container;
}

function renderRdhLoadedContent(project: any, activeTab: AppState['teacher']['roboticDesignToolkit']['loadedProjectActiveTab']): HTMLElement {
    const container = createElement('div', { className: 'rdh-content-pane' });

    const createKeyValueList = (obj: Record<string, any>) => {
        const list = createElement('ul', { className: 'key-value-list' });
        for (const [key, value] of Object.entries(obj)) {
            const li = createElement('li', {}, [
                createElement('strong', {}, [`${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}: `]),
                value
            ]);
            list.appendChild(li);
        }
        return list;
    };
    
    const createTableFromArray = (headers: string[], data: any[]) => {
        if (!data || data.length === 0) return createElement('p', {}, ['No data available.']);
        return createElement('table', { className: 'data-table' }, [
            createElement('thead', {}, [ createElement('tr', {}, headers.map(h => createElement('th', {}, [h]))) ]),
            createElement('tbody', {}, data.map(row => 
                createElement('tr', {}, Object.values(row).map(cell => createElement('td', {}, [String(cell)])))
            ))
        ]);
    };


    switch (activeTab) {
        case 'overview':
            container.append(
                createElement('h4', {}, ['Purpose']),
                createElement('p', {}, [project.robotPurpose || 'N/A']),
                createElement('h4', {}, ['Target Environment']),
                createElement('p', {}, [project.targetEnvironment || 'N/A']),
                createElement('h4', {}, ['Constraints']),
                createElement('pre', { style: 'white-space: pre-wrap;'}, [project.constraints || 'N/A']),
                createElement('h4', {}, ['UAE Relevance']),
                createElement('p', {}, [project.uaeRelevance || 'N/A'])
            );
            break;
        case 'specifications':
            container.append(
                createElement('h4', {}, ['Technical Specifications']),
                createKeyValueList(project.specifications || {})
            );
            break;
        case 'bom':
            container.append(
                createElement('h4', {}, ['Materials']),
                createTableFromArray(['ID', 'Name', 'Qty', 'Unit', 'Purpose'], project.materials || []),
                createElement('h4', { style: 'margin-top: 1.5rem;'}, ['Components']),
                createTableFromArray(['ID', 'Name', 'Qty', 'Purpose'], project.components || [])
            );
            break;
        case 'construction':
            container.append(
                createElement('h4', {}, ['Construction Steps']),
                createElement('ol', {}, (project.constructionSteps || []).map((step: any) => createElement('li', {}, [step.text])))
            );
            break;
        case 'testing':
             container.append(
                createElement('h4', {}, ['Testing Plan']),
                createElement('pre', { style: 'white-space: pre-wrap;'}, [project.testingPlan || 'N/A']),
                createElement('h4', { style: 'margin-top: 1.5rem;'}, ['Predicted Performance']),
                createTableFromArray(['Metric', 'Value'], project.performanceMetrics?.predicted || []),
                createElement('h4', { style: 'margin-top: 1.5rem;'}, ['Actual Performance']),
                createTableFromArray(['Metric', 'Value'], project.performanceMetrics?.actual || [])
            );
            break;
    }

    return container;
}

// --- TOOL SPECIFIC RENDERING ---

const renderRoboticDesignToolkit = (): HTMLElement => {
    const t = getT();
    const suite = appState.activeSuite;
    const state = appState[suite].roboticDesignToolkit;
    const setState = (newState: Partial<typeof state>) => {
        Object.assign(appState[suite].roboticDesignToolkit, newState);
        renderApp();
    };

    const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
    const outputContainer = createElement('div', { className: 'output-container rdh-container' });

    if (state.stage === 'chooser' || state.stage === 'form') {
        const chooserContent = createElement('div', { className: 'rdh-chooser' });
        if (state.stage === 'chooser') {
            chooserContent.append(
                createElement('h2', {}, [t.misc.rdhWelcome]),
                createElement('p', { className: 'subtitle' }, [t.misc.rdhWelcomeSub]),
                state.error ? renderError(state.error) : null,
                createElement('div', { className: 'chooser-buttons' }, [
                    createElement('button', { className: 'primary', onclick: () => setState({ stage: 'form' }) }, [t.buttons.generateNewDesign]),
                    createElement('button', { className: 'secondary', onclick: () => (document.getElementById('rdh-file-upload') as HTMLInputElement).click() }, [t.buttons.loadProject]),
                    createElement('input', { type: 'file', id: 'rdh-file-upload', style: 'display: none;', accept: '.json', onchange: handleRdhFileLoad }),
                ]),
                 createElement('p', { className: 'example-link', innerHTML: t.misc.rdhExample })
            );
        } else { // 'form' stage
            const form = createElement('form', {
                className: 'form-container',
                onsubmit: (e) => { e.preventDefault(); handleRdhGenerateDesign(e.target as HTMLFormElement, setState); }
            });
            const fieldset = createElement('fieldset');
            fieldset.append(
                createElement('legend', {}, [createElement('h3', {}, [t.buttons.generateNewDesign])]),
                createFormElement('rdh-desc', 'toolkitDesignDesc', 'textarea', { rows: 4, placeholder: t.placeholders.toolkitDesignDesc }),
                createFormElement('rdh-budget', 'budgetLevel', 'select', { choices: t.options.budgetLevel }),
                createFormElement('rdh-exp', 'experienceLevel', 'select', { choices: t.options.technicalLevel }),
                createElement('div', { className: 'form-actions' }, [
                    createElement('button', { type: 'button', className: 'secondary', onclick: () => setState({ stage: 'chooser' }) }, [t.buttons.close]),
                    createElement('button', { type: 'submit', className: 'primary' }, [t.buttons.generate])
                ])
            );
            form.appendChild(fieldset);
            chooserContent.appendChild(form);
        }
        outputContainer.appendChild(chooserContent);
    } else if (state.stage === 'generating') {
        outputContainer.appendChild(renderLoader('Generating your complete robot design...'));
    } else if (state.stage === 'result' && state.design) {
        const designTabs: (keyof Design | 'assembly')[] = ['overview', 'bom', 'wiring', 'code', 'assembly'];
        const designTabLabels = { overview: 'Overview', bom: 'BOM', wiring: 'Wiring & Diagram', code: 'Starter Code', assembly: t.misc.assemblyTitle };
        const resultContainer = createElement('div', { className: 'rdh-result-container' });

        const tabButtons = designTabs.map(tabKey =>
            createElement('button', {
                className: `tab-btn ${state.activeTab === tabKey ? 'active' : ''}`,
                onclick: () => setState({ activeTab: tabKey })
            }, [designTabLabels[tabKey as keyof typeof designTabLabels]])
        );
        const tabContainer = createElement('div', { className: 'tab-container' }, tabButtons);
        
        const content = renderRdhResultContent(state.design, state.activeTab);

        resultContainer.append(tabContainer, content);
        outputContainer.appendChild(resultContainer);
    } else if (state.stage === 'loaded' && state.loadedProject) {
        const loadedTabs: (keyof typeof appState.teacher.roboticDesignToolkit.loadedProjectActiveTab)[] = ['overview', 'specifications', 'bom', 'construction', 'testing'];
        const loadedTabLabels = { overview: 'Overview', specifications: 'Specifications', bom: 'BOM', construction: 'Construction', testing: 'Testing & Performance' };

        const tabButtons = loadedTabs.map(tabKey =>
            createElement('button', {
                className: `tab-btn ${state.loadedProjectActiveTab === tabKey ? 'active' : ''}`,
                onclick: () => setState({ loadedProjectActiveTab: tabKey })
            }, [loadedTabLabels[tabKey as keyof typeof loadedTabLabels]])
        );
        const tabContainer = createElement('div', { className: 'tab-container' }, tabButtons);
        const content = renderRdhLoadedContent(state.loadedProject, state.loadedProjectActiveTab);
        
        const header = createElement('div', {className: 'loaded-project-header'}, [
             createElement('h3', {}, [`${t.misc.rdhLoadedProject}: ${state.loadedProject.name}`]),
             createElement('button', { className: 'secondary', onclick: () => setState({stage: 'chooser', loadedProject: null})}, [t.buttons.loadNew])
        ]);

        outputContainer.append(header, tabContainer, content);
    }

    tabPane.appendChild(outputContainer);
    return tabPane;
};

const renderCodeInTheWild = (): HTMLElement => {
    const t = getT();
    const state = appState.student.codeInTheWild;
    const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
    const outputContainer = createElement('div', { className: 'output-container' });

    // Main view logic
    switch(state.view) {
        case 'idle':
            outputContainer.append(
                renderPlaceholder('📸', 'Identify electronic components using your camera or an image.'),
                createElement('div', { className: 'chooser-buttons' }, [
                    createElement('button', { className: 'primary', onclick: () => console.log("Start Camera") }, [t.buttons.startCamera]),
                    createElement('button', { className: 'secondary', onclick: () => (document.getElementById('wild-file-upload') as HTMLInputElement).click() }, [t.buttons.uploadImage]),
                    createElement('input', { type: 'file', id: 'wild-file-upload', style: 'display: none;', accept: 'image/*', onchange: () => console.log("File Uploaded") })
                ]),
                state.error ? renderError(state.error) : null
            );
            break;
        // Other cases (camera, preview, analyzing, workbench) would be built out here
        default:
             outputContainer.appendChild(
                renderPlaceholder('🚧', `View '${state.view}' is under construction.`)
            );
            break;
    }
    
    tabPane.appendChild(outputContainer);
    return tabPane;
};

const toolRenderers: { [key: string]: () => HTMLElement } = {
    // --- EDUCATOR TOOLS ---
    insightDashboard: () => {
        const t = getT();
        const state = appState.teacher.insightDashboard;
        const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
        const outputContainer = createElement('div', { className: 'output-container' });

        if (state.view === 'detail' && state.selectedStudentId) {
            outputContainer.appendChild(renderDashboardDetailView(state.selectedStudentId));
        } else {
            outputContainer.appendChild(renderDashboardGridView());
        }

        tabPane.appendChild(outputContainer);
        return tabPane;
    },
    projectHub: () => {
        const t = getT();
        const state = appState.teacher.projectHub;

        const formPanel = createElement('div', { className: 'form-panel-wrapper' });
        const outputContainer = createElement('div', { className: 'output-container' });

        // Left Panel: Roster & Project Generation
        const rosterFieldset = createElement('fieldset', {}, [
            createElement('legend', {}, [createElement('h4', {}, [t.misc.projectHubRoster])]),
            createElement('form', {
                className: 'add-student-form',
                onsubmit: (e) => {
                    e.preventDefault();
                    const input = (e.target as HTMLFormElement).elements.namedItem('student-name') as HTMLInputElement;
                    if (input.value.trim()) {
                        state.students.push({ 
                            id: `student-${Date.now()}`, 
                            name: input.value.trim(),
                            // Add default simulated data for new students
                            simulatedBadges: [],
                            simulatedPortfolioCount: 0,
                            diagnosticHistory: [],
                        });
                        input.value = '';
                        renderApp();
                    }
                }
            }, [
                createFormElement('student-name', 'hubAddNewStudent', 'text', { placeholder: t.placeholders.projectHubStudentName }),
                createElement('button', { type: 'submit', className: 'secondary' }, [t.buttons.addStudent])
            ])
        ]);

        const projectGenFieldset = createElement('fieldset', { id: 'project-gen-fieldset', style: 'margin-top: 1.5rem;' }, [
            createElement('legend', {}, [createElement('h4', {}, [t.labels.projectHubGenerate])]),
            createFormElement('project-theme', 'projectHubTheme', 'text', { placeholder: t.placeholders.projectHubTheme }),
            createFormElement('project-difficulty', 'projectHubDifficulty', 'select', { choices: t.options.difficultyLevel }),
             createElement('button', {
                 type: 'button',
                 className: 'primary',
                 disabled: state.isGeneratingProject,
                 onclick: () => handleGenerateProject(projectGenFieldset as HTMLFieldSetElement)
            }, [state.isGeneratingProject ? t.buttons.generating : t.buttons.generate])
        ]);
        if(state.error) {
            projectGenFieldset.appendChild(renderError(state.error));
        }

        formPanel.append(rosterFieldset, projectGenFieldset);

        // Right Panel: Projects & Assignments
        const availableProjects = state.projects.filter(p => !state.assignments.some(a => a.projectId === p.id));

        outputContainer.append(
            // Available Projects
            createElement('div', { className: 'project-list-container' }, [
                createElement('h4', {}, [t.labels.projectHubAvailable]),
                availableProjects.length > 0 ?
                createElement('ul', { className: 'project-list' },
                    availableProjects.map(project =>
                        createElement('li', { className: 'project-item' }, [
                            createElement('div', { className: 'project-info' }, [
                                createElement('strong', {}, [project.title]),
                                createElement('span', {}, [project.description])
                            ]),
                            createElement('div', { className: 'project-actions' }, [
                                createElement('select', {
                                    onchange: (e) => {
                                        const studentId = (e.target as HTMLSelectElement).value;
                                        if(studentId) {
                                            handleAssignProject(studentId, project.id);
                                            (e.target as HTMLSelectElement).value = '';
                                        }
                                    }
                                }, [
                                    createElement('option', { value: '' }, [t.labels.projectHubAssignTo]),
                                    ...state.students
                                        .filter(s => !state.assignments.some(a => a.studentId === s.id))
                                        .map(s => createElement('option', { value: s.id }, [s.name]))
                                ])
                            ])
                        ])
                    )
                ) : createElement('p', { className: 'empty-list-message' }, [t.misc.noUnassignedProjects])
            ]),
            // Assignments
            createElement('div', { className: 'project-list-container' }, [
                 createElement('h4', {}, [t.labels.projectHubAssignments]),
                 state.assignments.length > 0 ?
                 createElement('ul', { className: 'assignment-list' },
                    state.assignments.map(assignment => {
                        const student = state.students.find(s => s.id === assignment.studentId);
                        const project = state.projects.find(p => p.id === assignment.projectId);
                        if(!student || !project) return null;

                        return createElement('li', { className: 'assignment-item' }, [
                            createElement('div', { className: 'assignment-info' }, [
                                createElement('strong', {}, [student.name]),
                                createElement('span', {}, [project.title]),
                            ]),
                            createElement('button', {
                                className: 'secondary',
                                onclick: () => handleOpenReviewModal(assignment)
                            }, [t.buttons.reviewWork])
                        ]);
                    })
                 ) : createElement('p', { className: 'empty-list-message' }, [t.misc.projectHubUnassigned])
            ])
        );

        return createElement('div', { className: 'tab-pane active' }, [formPanel, outputContainer]);
    },
    challengeBoard: () => {
        const t = getT();
        const suite = appState.activeSuite;
        
        if (suite === 'teacher') {
            const state = appState.teacher.challengeBoard;
            const formPanel = createElement('div', { className: 'form-panel-wrapper' });
            const outputContainer = createElement('div', { className: 'output-container' });

            const form = createElement('form', { className: 'form-container', onsubmit: handleCreateBounty });
            const fieldset = createElement('fieldset');
            fieldset.append(
                createElement('legend', {}, [createElement('h4', {}, [t.misc.createBounty])]),
                createFormElement('bounty-title', 'bountyTitle', 'text', { placeholder: t.placeholders.bountyTitle, required: true }),
                createFormElement('bounty-desc', 'bountyDesc', 'textarea', { placeholder: t.placeholders.bountyDesc, rows: 4, required: true }),
                createFormElement('bounty-xp', 'bountyXP', 'number', { placeholder: t.placeholders.bountyXP, required: true, min: 10 }),
                createElement('button', { type: 'submit', className: 'primary', disabled: state.isCreating }, [t.buttons.postBounty])
            );
            form.appendChild(fieldset);
            formPanel.appendChild(form);

            outputContainer.appendChild(createElement('h3', {}, [t.misc.activeBounties]));
            if (state.bounties.length === 0) {
                outputContainer.appendChild(renderPlaceholder('🏆', t.misc.noBounties));
            } else {
                const grid = createElement('div', { className: 'challenge-board-grid' });
                state.bounties.forEach(bounty => grid.appendChild(renderBountyCard(bounty, 'teacher')));
                outputContainer.appendChild(grid);
            }
            return createElement('div', { className: 'tab-pane active' }, [formPanel, outputContainer]);
        } else { // Student
            const state = appState.teacher.challengeBoard; // Students view teacher's bounties
            const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
            const outputContainer = createElement('div', { className: 'output-container' });
            outputContainer.appendChild(createElement('h3', {}, [t.misc.activeBounties]));
            if (state.bounties.length === 0) {
                outputContainer.appendChild(renderPlaceholder('🏆', t.misc.noBounties));
            } else {
                const grid = createElement('div', { className: 'challenge-board-grid' });
                state.bounties.forEach(bounty => grid.appendChild(renderBountyCard(bounty, 'student')));
                outputContainer.appendChild(grid);
            }
            tabPane.appendChild(outputContainer);
            return tabPane;
        }
    },
    languageArchitect: () => {
        const t = getT();
        const state = appState.teacher;
        const { states, transitions } = state.languageArchitect;

        const formPanel = createElement('div', { className: 'form-panel-wrapper' });
        const outputContainer = createElement('div', { className: 'output-container' });
        const toolKey = 'languageArchitect';

        // Left Panel (Form)
        const statesSection = createElement('div', { className: 'la-section' }, [
            createElement('h4', {}, [t.labels.laStates]),
            createElement('div', { className: 'la-list' }, states.map(renderLaStateItem)),
            createElement('button', { type: 'button', className: 'secondary add-btn', onclick: handleLaAddState }, [t.buttons.laAddState])
        ]);
        const transitionsSection = createElement('div', { className: 'la-section' }, [
            createElement('h4', {}, [t.labels.laTransitions]),
            createElement('div', { className: 'la-list' }, transitions.map(renderLaTransitionItem)),
            createElement('button', { type: 'button', className: 'secondary add-btn', onclick: handleLaAddTransition }, [t.buttons.laAddTransition])
        ]);

        const submitButton = createElement('button', {
            type: 'button',
            className: 'primary',
            style: 'margin-top: 1.5rem;',
            disabled: state.isLoading[toolKey],
            onclick: handleGenerateBehavior
        }, [state.isLoading[toolKey] ? t.buttons.generating : t.buttons.generate]);

        formPanel.append(statesSection, transitionsSection, submitButton);

        // Right Panel (Output)
        if (state.isLoading[toolKey]) {
            outputContainer.appendChild(renderLoader(t.misc.loadingContent));
        } else if (state.errors[toolKey]) {
            outputContainer.appendChild(renderError(state.errors[toolKey]!));
        } else if (state.outputs[toolKey]) {
            const outputText = state.outputs[toolKey];
            // Simple parsing to find code blocks
            const codeMatch = outputText.match(/```(?:cpp|c\+\+)?\n([\s\S]+?)```/);
            const mermaidMatch = outputText.match(/```(?:mermaid)?\n([\s\S]+?)```/);
            
            if (codeMatch) {
                const codeBlock = createElement('div', { className: 'code-block-container' }, [
                    createElement('pre', {}, [createElement('code', {}, [codeMatch[1].trim()])]),
                    createElement('button', {
                        className: 'secondary copy-btn',
                        onclick: (e) => handleCopyToClipboard(codeMatch[1].trim(), e.currentTarget as HTMLButtonElement)
                    }, [t.buttons.copy])
                ]);
                outputContainer.appendChild(createElement('h4', {}, ['Arduino C++ Code']));
                outputContainer.appendChild(codeBlock);
            }
            if (mermaidMatch) {
                outputContainer.appendChild(createElement('h4', {}, ['Mermaid Diagram']));
                outputContainer.appendChild(createElement('div', { className: 'mermaid', textContent: mermaidMatch[1].trim() }));
            }
        } else {
            outputContainer.appendChild(renderPlaceholder('🤖', 'Design your robot\'s behavior and the code will appear here.'));
        }

        return createElement('div', { className: 'tab-pane active' }, [formPanel, outputContainer]);
    },
    documentationGenerator: createGenericToolRenderer(
        'teacher',
        'documentationGenerator',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('doc-topic', 'docTopic', 'text', { placeholder: t.placeholders.docTopic }),
                createFormElement('doc-style', 'docStyle', 'select', { choices: t.options.docStyle }),
                createFormElement('doc-audience', 'docAudience', 'select', { choices: t.options.docAudience }),
                createFormElement('doc-best-practices', 'docBestPractices', 'checkbox')
            );
        },
        (values) => `Generate a simplified, student-friendly datasheet for the component "${values['doc-topic']}".
        Style: ${values['doc-style']}.
        Audience: ${values['doc-audience']}.
        ${values['doc-best-practices'] ? "Include a 'Best Practices' section." : ""}
        The output should be well-structured markdown.`
    ),
    codeReviewAssistant: createGenericToolRenderer(
        'teacher',
        'codeReviewAssistant',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('code-snippet', 'codeSnippet', 'textarea', { placeholder: t.placeholders.codeSnippet, rows: 10 }),
                createFormElement('project-goal', 'projectGoal', 'text', { placeholder: t.placeholders.projectGoal })
            );
        },
        (values) => `You are a code reviewer for a high school robotics class. Review the following code snippet.
        Project Goal: ${values['project-goal']}
        Code:
        \`\`\`
        ${values['code-snippet']}
        \`\`\`
        Provide feedback on correctness, efficiency, style, and potential bugs. Address the student directly.`
    ),
    projectRubricGenerator: createGenericToolRenderer(
        'teacher',
        'projectRubricGenerator',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('task-description', 'taskDescription', 'textarea', { placeholder: t.placeholders.taskDescription, rows: 5 })
            );
        },
        (values) => `Create a detailed project rubric for the following robotics project: "${values['task-description']}".
        The rubric should include criteria for "Design/Build Quality", "Code Quality", "Functionality", and "Documentation".
        For each criterion, define 4 levels of achievement: Exemplary, Proficient, Developing, and Beginning.`
    ),
     curriculumPlanner: createGenericToolRenderer(
        'teacher',
        'curriculumPlanner',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('lesson-topic', 'lessonTopic', 'textarea', { placeholder: t.placeholders.lessonTopic, rows: 3 }),
                createFormElement('lesson-structure', 'lessonStructure', 'select', { choices: t.options.lessonStructure }),
                createFormElement('time-allotment', 'timeAllotment', 'number', { min: 1, max: 30, value: '5' })
            );
        },
        (values) => `You are a curriculum designer for a high school robotics program.
        Design a lesson plan for the topic: "${values['lesson-topic']}".
        The structure should be a "${values['lesson-structure']}" format, covering ${values['time-allotment']} days/sessions.
        For each day/session, include: Learning Objectives, Key Concepts, a Hands-on Activity, and an Assessment method.
        The language should be clear and aimed at educators.`
    ),
     quizGenerator: createGenericToolRenderer(
        'teacher',
        'quizGenerator',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('quiz-topic', 'topic', 'text', { placeholder: t.placeholders.quizTopic }),
                createFormElement('num-questions', 'numQuestions', 'number', { min: 1, max: 20, value: '5' }),
                createFormElement('question-types', 'questionTypes', 'checkbox', { choices: t.questionTypes, inline: true }),
                createFormElement('difficulty-level', 'difficultyLevel', 'select', { choices: t.options.difficultyLevel })
            );
        },
        (values) => `Generate a quiz for a high school robotics class.
        Topic: ${values['quiz-topic']}
        Number of Questions: ${values['num-questions']}
        Question Types: ${Array.isArray(values['question-types']) ? (values['question-types'] as string[]).join(', ') : 'any'}
        Difficulty: ${values['difficulty-level']}
        Provide the questions and a separate answer key.`
    ),
     starterCodeGenerator: createGenericToolRenderer(
        'teacher',
        'starterCodeGenerator',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('starter-code-project', 'starterCodeProject', 'text', { placeholder: t.placeholders.starterCodeProject }),
                createFormElement('starter-code-language', 'starterCodeLanguage', 'text', { placeholder: t.placeholders.starterCodeLanguage, value: 'Arduino C++' })
            );
        },
        (values) => `Generate well-commented starter code for the following robotics project: "${values['starter-code-project']}".
        The target platform/language is: ${values['starter-code-language']}.
        The code should include setup(), loop(), and placeholder functions for the main logic.`
    ),
     cybersecurityAdvisor: createGenericToolRenderer(
        'teacher',
        'cybersecurityAdvisor',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('cybersecurity-context', 'cybersecurityContext', 'textarea', { placeholder: t.placeholders.cybersecurityContext, rows: 4 })
            );
        },
        (values) => `Generate a safety protocol checklist for a student robotics project.
        Project Context: ${values['cybersecurity-context']}.
        The checklist should cover Electrical Safety (e.g., power sources, short circuits), Mechanical Safety (e.g., moving parts, sharp edges), and General Workshop Safety. Format as a markdown checklist.`
    ),
     hackathonPlanner: createGenericToolRenderer(
        'teacher',
        'hackathonPlanner',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('hackathon-theme', 'hackathonTheme', 'text', { placeholder: t.placeholders.hackathonTheme }),
                createFormElement('hackathon-duration', 'duration', 'text', { placeholder: t.placeholders.hackathonDuration }),
                createFormElement('hackathon-location', 'location', 'text', { placeholder: t.placeholders.hackathonLocation })
            );
        },
        (values) => `Plan a robotics competition (hackathon) for high school students.
        Theme: ${values['hackathon-theme']}
        Duration: ${values['hackathon-duration']}
        Location: ${values['hackathon-location']}
        Generate a detailed plan including:
        1. A sample schedule of events.
        2. Three distinct project challenges related to the theme.
        3. A set of judging criteria.`
    ),
    devlogGenerator: createGenericToolRenderer(
        'teacher',
        'devlogGenerator',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('devlog-project-name', 'projectName', 'text', { placeholder: t.placeholders.devlogProjectName }),
                createFormElement('devlog-updates', 'devlogUpdates', 'textarea', { placeholder: t.placeholders.devlogUpdates, rows: 6 }),
                createFormElement('devlog-audience', 'audience', 'select', { choices: t.options.audience })
            );
        },
        (values) => `You are an AI assistant helping a student write a build log for their robotics project.
        Project Name: ${values['devlog-project-name']}
        Key Updates: ${values['devlog-updates']}
        Target Audience: ${values['devlog-audience']}
        Based on the updates, write a structured and engaging build log entry. Use sections like "Progress This Week", "Challenges Faced", and "Next Steps".`
    ),
    projectIdeaGenerator: () => {
        const t = getT();
        const toolKey = 'projectIdeaGenerator';
        const state = appState.teacher;
    
        const formPanel = createElement('div', { className: 'form-panel-wrapper' });
        const outputContainer = createElement('div', { className: 'output-container' });
    
        const form = createElement('form', {
            className: 'form-container',
            onsubmit: async (e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const tech = formData.get('idea-tech');
                const area = formData.get('idea-area');
    
                if (!tech || !area) return;
    
                state.isLoading[toolKey] = true;
                state.errors[toolKey] = null;
                renderApp();
    
                const prompt = `
                    Generate three innovative and distinct robotics project ideas for high school to early university students.
                    The projects must combine the Core Technology of "${t.options.ideaTech[tech as keyof typeof t.options.ideaTech]}" with the Application Area of "${t.options.ideaArea[area as keyof typeof t.options.ideaArea]}".
    
                    For each idea, provide:
                    1.  **Project Title:** A creative and descriptive name.
                    2.  **Concept:** A one-paragraph summary of the project.
                    3.  **Innovative Aspect:** A short sentence explaining what makes this project novel or challenging.
                    4.  **Core Components:** A brief list of key hardware needed (e.g., Raspberry Pi, camera, specific sensors).
    
                    Format the entire output as a single JSON object. The root object should have a key "projects", which is an array of the three project idea objects. Each project object should have the keys "title", "concept", "innovativeAspect", and "coreComponents".
                `;
    
                try {
                    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: 'application/json' } });
                    state.outputs[toolKey] = response.text;
                } catch (error) {
                    console.error(`Error in ${toolKey}:`, error);
                    state.errors[toolKey] = `An error occurred. Please try again.`;
                } finally {
                    state.isLoading[toolKey] = false;
                    renderApp();
                }
            }
        });
    
        const fieldset = createElement('fieldset', {});
        fieldset.append(
            createElement('legend', {}, [createElement('h3', {}, [t.tabs[toolKey]])]),
            createFormElement('idea-tech', 'ideaTech', 'select', { choices: t.options.ideaTech }),
            createFormElement('idea-area', 'ideaArea', 'select', { choices: t.options.ideaArea }),
            createElement('button', { type: 'submit', className: 'primary', disabled: state.isLoading[toolKey] }, [
                state.isLoading[toolKey] ? t.buttons.generating : t.buttons.generate
            ])
        );
        form.appendChild(fieldset);
        formPanel.appendChild(form);
    
        // Output rendering for JSON
        if (state.isLoading[toolKey]) {
            outputContainer.appendChild(renderLoader(t.misc.loadingContent));
        } else if (state.errors[toolKey]) {
            outputContainer.appendChild(renderError(state.errors[toolKey]!));
        } else if (state.outputs[toolKey]) {
            try {
                const result = JSON.parse(state.outputs[toolKey]);
                if (result.projects && Array.isArray(result.projects)) {
                    result.projects.forEach((project: any) => {
                        const card = createElement('div', { className: 'content-card purple' });
                        card.append(
                            createElement('h4', {}, [project.title]),
                            createElement('p', {}, [project.concept]),
                            createElement('strong', {}, [t.misc.innovativeAspect]),
                            createElement('p', {}, [project.innovativeAspect]),
                            createElement('strong', {}, ['Core Components: ']),
                            createElement('p', {}, [project.coreComponents.join(', ')])
                        );
                        outputContainer.appendChild(card);
                    });
                }
            } catch (e) {
                // Fallback to text if JSON parsing fails
                outputContainer.appendChild(formatAIResponseToCards(state.outputs[toolKey]));
            }
        } else {
            outputContainer.appendChild(renderPlaceholder('💡', 'Your generated ideas will appear here.'));
        }
    
        return createElement('div', { className: 'tab-pane active' }, [formPanel, outputContainer]);
    },
    roboticDesignToolkit: renderRoboticDesignToolkit,
    promptRefiner: () => {
        const t = getT();
        const state = appState.teacher.promptRefiner;
        const toolKey = 'promptRefiner';

        const formPanel = createElement('div', { className: 'form-panel-wrapper' });
        const outputContainer = createElement('div', { className: 'output-container' });

        const form = createElement('form', {
            className: 'form-container',
            onsubmit: (e) => { e.preventDefault(); handleRefinePrompt(e.target as HTMLFormElement); }
        });

        const fieldset = createElement('fieldset', {});
        fieldset.append(
            createElement('legend', {}, [createElement('h3', {}, [t.tabs[toolKey]])]),
            createFormElement('prompt-goal', 'promptStudioGoal', 'textarea', { rows: 3, placeholder: t.placeholders.promptStudioGoal }),
            createFormElement('prompt-context', 'promptStudioContext', 'textarea', { rows: 5, placeholder: t.placeholders.promptStudioContext }),
            createFormElement('prompt-persona', 'promptStudioPersona', 'select', { choices: t.options.promptStudioPersona }),
            createFormElement('prompt-format', 'promptStudioFormat', 'select', { choices: t.options.promptStudioFormat }),
            createElement('button', { type: 'submit', className: 'primary', disabled: state.isLoading }, [
                state.isLoading ? t.buttons.refining : t.buttons.refine
            ])
        );
        form.appendChild(fieldset);
        formPanel.appendChild(form);
        
        // Output Panel
        if (state.isLoading) {
            outputContainer.appendChild(renderLoader(t.misc.loadingContent));
        } else if (state.error) {
            outputContainer.appendChild(renderError(state.error));
        } else if (state.refinedPrompt && state.testResponse) {
            const refinedPromptContainer = createElement('div', { className: 'code-block-container' }, [
                createElement('pre', { style: 'white-space: pre-wrap;'}, [createElement('code', {}, [state.refinedPrompt])]),
                createElement('button', {
                    className: 'secondary copy-btn',
                    onclick: (e) => handleCopyToClipboard(state.refinedPrompt!, e.currentTarget as HTMLButtonElement)
                }, [t.buttons.copy])
            ]);
            
            outputContainer.append(
                createElement('h4', {}, [t.labels.promptStudioRefined]),
                refinedPromptContainer,
                createElement('h4', { style: 'margin-top: 1.5rem;' }, [t.labels.promptStudioTestRun]),
                formatAIResponseToCards(state.testResponse)
            )

        } else {
            outputContainer.appendChild(renderPlaceholder('✨', t.misc.promptStudioPlaceholder));
        }


        return createElement('div', { className: 'tab-pane active' }, [formPanel, outputContainer]);
    },

    // --- LEARNER TOOLS ---
    diagnosticsAgent: () => {
        const t = getT();
        const state = appState.student.diagnosticsAgent;
        const toolKey = 'diagnosticsAgent';

        const formPanel = createElement('div', { className: 'form-panel-wrapper' });
        const outputContainer = createElement('div', { className: 'output-container' });

        const form = createElement('form', {
            className: 'form-container',
            onsubmit: (e) => { e.preventDefault(); handleDiagnosticSubmit(e.target as HTMLFormElement); }
        });

        const imageUploadLabel = createElement('label', { htmlFor: 'diag-wiring', className: 'secondary' }, [t.buttons.uploadImage]);
        const imageUploadInput = createFormElement('diag-wiring', 'diagnosticsWiring', 'file', { accept: "image/*" });
        imageUploadInput.classList.add('hidden-file-input');
        imageUploadInput.querySelector('input')!.onchange = handleDiagnosticImageUpload;

        const imagePreview = state.imageData ?
            createElement('div', { className: 'image-upload-preview-container' }, [
                createElement('img', { src: state.imageData.data, alt: state.imageData.name, className: 'image-preview' }),
                createElement('button', {
                    type: 'button',
                    className: 'remove-image-btn',
                    onclick: () => {
                        state.imageData = null;
                        (form.querySelector('#diag-wiring') as HTMLInputElement).value = '';
                        renderApp();
                    }
                }, ['×'])
            ]) : null;

        const fieldset = createElement('fieldset', {}, [
            createElement('legend', {}, [createElement('h3', {}, [t.tabs[toolKey]])]),
            createFormElement('diag-symptom', 'diagnosticsSymptom', 'textarea', { placeholder: t.placeholders.diagnosticsSymptom, rows: 3 }),
            createFormElement('diag-code', 'diagnosticsCode', 'textarea', { placeholder: t.placeholders.diagnosticsCode, rows: 10 }),
            createElement('div', { className: 'form-group' }, [
                createElement('label', {}, [t.labels.diagnosticsWiring]),
                createElement('div', { className: 'upload-controls' }, [imageUploadLabel, imageUploadInput, imagePreview].filter(Boolean) as Node[])
            ]),
            createElement('button', {
                type: 'submit',
                className: 'primary',
                disabled: state.isLoading
            }, [state.isLoading ? t.buttons.submitting : t.buttons.getDiagnosis])
        ]);
        form.appendChild(fieldset);
        formPanel.appendChild(form);

        // Output
        if (state.isLoading) {
            outputContainer.appendChild(renderLoader('Analyzing...'));
        } else if (state.error) {
            outputContainer.appendChild(renderError(state.error));
        } else if (state.diagnosis) {
            outputContainer.appendChild(formatAIResponseToCards(state.diagnosis));
        } else {
            outputContainer.appendChild(renderPlaceholder('🔬', t.misc.diagnosticsPlaceholder));
        }

        return createElement('div', { className: 'tab-pane active' }, [formPanel, outputContainer]);
    },
    skillTree: () => {
        const t = getT();
        const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
        const container = createElement('div', { className: 'skill-tree-container' });
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute('viewBox', '0 0 100 100');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.classList.add('skill-tree-svg');

        // Glow filter for mastered nodes
        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        const filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");
        filter.setAttribute('id', 'glow');
        const feGaussianBlur = document.createElementNS("http://www.w3.org/2000/svg", "feGaussianBlur");
        feGaussianBlur.setAttribute('stdDeviation', '0.5');
        feGaussianBlur.setAttribute('result', 'coloredBlur');
        filter.appendChild(feGaussianBlur);
        defs.appendChild(filter);
        svg.appendChild(defs);

        // Draw connectors
        SKILL_TREE_DATA.forEach(node => {
            node.prerequisites.forEach(prereqId => {
                const prereqNode = SKILL_TREE_DATA.find(n => n.id === prereqId);
                if (prereqNode) {
                    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
                    line.setAttribute('x1', String(prereqNode.position.x));
                    line.setAttribute('y1', String(prereqNode.position.y));
                    line.setAttribute('x2', String(node.position.x));
                    line.setAttribute('y2', String(node.position.y));
                    line.classList.add('connector');
                    svg.appendChild(line);
                }
            });
        });

        // Draw nodes
        SKILL_TREE_DATA.forEach(node => {
            const status = appState.student.skillTree.nodeStatus[node.id] || 'locked';
            const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
            g.classList.add('node-group', status);
            g.onclick = () => handleOpenSkillTreeModal(node.id);

            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute('cx', String(node.position.x));
            circle.setAttribute('cy', String(node.position.y));
            circle.setAttribute('r', '4');
            circle.classList.add('node-circle');

            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute('x', String(node.position.x));
            text.setAttribute('y', String(node.position.y));
            text.textContent = node.name;
            text.classList.add('node-text');

            g.appendChild(circle);
            g.appendChild(text);
            svg.appendChild(g);
        });

        container.appendChild(svg);
        tabPane.appendChild(container);
        return tabPane;
    },
    codeInTheWild: renderCodeInTheWild,
    portfolioBuilder: () => {
        const t = getT();
        const state = appState.student.portfolio;
        const generatorState = appState.student.portfolioGenerator;
        const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
        const outputContainer = createElement('div', { className: 'output-container' });

        if (state.length === 0) {
            outputContainer.appendChild(renderPlaceholder('🗂️', 'Your portfolio is empty. Save content from other tools to get started.'));
        } else {
            const grid = createElement('div', { className: 'portfolio-grid' });
            state.forEach(item => {
                const card = createElement('div', { className: 'portfolio-item-card' }, [
                    createElement('h3', {}, [item.title]),
                    createElement('div', { className: 'card-content' }, [item.content]),
                    createElement('div', { className: 'card-footer' }, [
                        createElement('span', { className: 'source-tag' }, [item.sourceTool]),
                        createElement('span', { className: 'date-tag' }, [item.date])
                    ]),
                    createElement('div', { className: 'portfolio-actions' }, [
                        createElement('button', {
                            className: 'secondary',
                            onclick: () => {
                                item.isPublished = !item.isPublished;
                                // Award XP only on first publish
                                if (item.isPublished) appState.student.xp += 50;
                                renderApp();
                            }
                        }, [item.isPublished ? t.buttons.unpublish : t.buttons.publish])
                    ])
                ]);
                grid.appendChild(card);
            });
            outputContainer.appendChild(grid);
        }

        // Portfolio Website Generator
        if (state.length > 0) {
            const generatorSection = createElement('div', { className: 'portfolio-generator' });
            generatorSection.append(
                createElement('h3', {}, [t.buttons.generateWebsite]),
                createElement('button', {
                    className: 'primary',
                    disabled: generatorState.isGenerating,
                    onclick: handleGeneratePortfolioWebsite
                }, [generatorState.isGenerating ? t.buttons.generating : t.buttons.generateWebsite])
            );
            if(generatorState.isGenerating) {
                 generatorSection.appendChild(renderLoader('Building your website...'));
            } else if (generatorState.error) {
                 generatorSection.appendChild(renderError(generatorState.error));
            } else if (generatorState.generatedHtml) {
                 generatorSection.append(
                    createElement('h4', { style: 'margin-top: 1.5rem;' }, [t.misc.portfolioWebsitePreview]),
                    createElement('iframe', { className: 'portfolio-preview', srcdoc: generatorState.generatedHtml }),
                    createElement('button', {
                        className: 'secondary',
                        style: 'margin-top: 1rem;',
                        onclick: () => {
                            const zip = new JSZip();
                            zip.file("index.html", generatorState.generatedHtml!);
                            zip.generateAsync({type:"blob"}).then(function(content: any) {
                                const link = document.createElement('a');
                                link.href = URL.createObjectURL(content);
                                link.download = "portfolio-website.zip";
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                            });
                        }
                    }, [t.buttons.downloadWebsite])
                 );
            }
             outputContainer.appendChild(generatorSection);
        }

        tabPane.appendChild(outputContainer);
        return tabPane;
    },
    certificationHub: () => {
        const state = appState.student.certificationHub;
        const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
        const outputContainer = createElement('div', { className: 'output-container' });

        if (state.isLoading) {
            outputContainer.appendChild(renderLoader('Loading...'));
        } else {
             switch(state.view) {
                case 'selection':
                    outputContainer.appendChild(renderChSelectionView());
                    break;
                case 'exam':
                    outputContainer.appendChild(renderChExamView());
                    break;
                 case 'results':
                    outputContainer.appendChild(renderChResultsView());
                    break;
                 case 'certificate':
                    outputContainer.appendChild(renderChBadgeView());
                    break;
            }
        }

        tabPane.appendChild(outputContainer);
        return tabPane;
    },
    flashcardGenerator: createGenericToolRenderer(
        'student',
        'flashcardGenerator',
         (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('flashcard-topic', 'flashcardTopic', 'text', { placeholder: t.placeholders.flashcardTopic }),
                createFormElement('num-flashcards', 'numFlashcards', 'number', { min: 3, max: 20, value: '5' })
            );
        },
        (values) => `Generate ${values['num-flashcards']} flashcards on the topic "${values['flashcard-topic']}".
        For each card, provide a "term" and a "definition".
        Respond in JSON format as an array of objects, like: [{"term": "...", "definition": "..."}]`,
        '🃏', 'Your generated flashcards will appear here.'
    ),
    conceptExplainer: createGenericToolRenderer(
        'student',
        'conceptExplainer',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('concept-topic', 'conceptTopic', 'text', { placeholder: t.placeholders.conceptTopic })
            );
        },
        (values) => `Explain the robotics concept "${values['concept-topic']}" as if I were a high school student. Use clear language and a simple analogy. Keep it concise.`
    ),
    algorithmSolver: createGenericToolRenderer(
        'student',
        'algorithmSolver',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                 createFormElement('algorithm-problem', 'solverProblem', 'textarea', { placeholder: t.placeholders.algorithmProblem, rows: 4 })
            );
        },
        (values) => `Solve the following robotics algorithm or kinematics problem: "${values['algorithm-problem']}". Provide a step-by-step explanation. If it's a math problem, show your work using LaTeX for formulas.`
    ),
    codingArena: createGenericToolRenderer(
        'student',
        'codingArena',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('practice-topic', 'practiceTopic', 'textarea', { placeholder: t.placeholders.practiceTopic, rows: 4 })
            );
        },
        (values) => `Generate a programming challenge for a simulated robot. The scenario is: "${values['practice-topic']}".
        Describe the goal and provide starter code in JavaScript with comments explaining the available robot functions (e.g., robot.moveForward(), robot.turnLeft(), robot.getDistance()).`
    ),
     systemDesignVisualizer: createGenericToolRenderer(
        'student',
        'systemDesignVisualizer',
        (fieldset) => {
            const t = getT();
            fieldset.append(
                createFormElement('visualizer-prompt', 'visualizerPrompt', 'text', { placeholder: t.placeholders.visualizerPrompt })
            );
        },
        (values) => `Generate a MermaidJS graph definition ('graph TD') for the following electronics circuit or system: "${values['visualizer-prompt']}". The diagram should show the key components and their connections.`
    ),
    codingTutor: createChatToolRenderer(
        'student',
        'codingTutor',
        'You are a friendly and helpful AI pair programmer for a student learning robotics with Arduino. Be encouraging and provide clear explanations and code examples.',
        'tutorChat'
    ),
    roboConnectHub: () => {
         const t = getT();
        const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
        const outputContainer = createElement('div', { className: 'output-container' });
        outputContainer.appendChild(renderPlaceholder('🔌', 'RoboConnect Hub is under construction.'));
        tabPane.appendChild(outputContainer);
        return tabPane;
    },
    projectShowcase: () => {
         const t = getT();
         const tabPane = createElement('div', { className: 'tab-pane active single-panel-layout' });
         const outputContainer = createElement('div', { className: 'output-container' });

         const publishedItems = appState.student.portfolio.filter(item => item.isPublished);

         if(publishedItems.length === 0) {
              outputContainer.appendChild(renderPlaceholder('🌟', t.misc.showcaseEmpty));
         } else {
             const grid = createElement('div', { className: 'showcase-grid' });
             publishedItems.forEach(item => {
                 const card = createElement('div', { className: 'showcase-item-card' }, [
                     createElement('h3', {}, [item.title]),
                     createElement('div', { className: 'card-content' }, [item.content.substring(0, 150) + (item.content.length > 150 ? '...' : '')]),
                      createElement('div', { className: 'card-footer' }, [
                         createElement('span', { className: 'author-tag' }, [t.misc.author]),
                         createElement('button', {
                             className: 'secondary',
                             onclick: () => {
                                 appState.student.showcaseModal.isOpen = true;
                                 appState.student.showcaseModal.item = item;
                                 renderApp();
                             }
                         }, [t.buttons.view])
                     ])
                 ]);
                 grid.appendChild(card);
             });
             outputContainer.appendChild(grid);
         }
         tabPane.appendChild(outputContainer);
         return tabPane;
    },
};



// --- MAIN APP INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    // Inject A-Frame and other libraries if needed for specific tools
    if (!document.querySelector('script[src="https://aframe.io/releases/1.5.0/aframe.min.js"]')) {
        const aframeScript = document.createElement('script');
        aframeScript.src = 'https://aframe.io/releases/1.5.0/aframe.min.js';
        document.head.appendChild(aframeScript);
    }

    renderApp();
});
