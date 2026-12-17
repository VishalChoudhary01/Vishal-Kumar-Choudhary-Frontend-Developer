export const projects = [



{
    id: "class-fuse",
    number: "01",
    name: "ClassFuse",
    slug: "class-fuse",
    category: "tool",
    categoryLabel: "Developer Tool",

    description:
        "A component-first Tailwind CSS formatter that transforms complete React components into cleaner, consistently formatted code while preserving their original functionality.",

    role: "Full-stack Developer",

    year: "2026",

   technologies: [
  "Next.js",
  "JavaScript",
  "Tailwind CSS v4",
  "Redux Toolkit",
  "Motion",
  "Lenis",
  "Prettier",
  "Prettier Tailwind Plugin",
  "React Icons",
  "Animate Icons",
  "Auth.js / NextAuth",
  "MongoDB",
  "Argon2",
  "Nodemailer",
  "Monaco Editor",
  "Matter.js",
  "Babel Parser",
  "clsx",
  "tailwind-merge",
],


    contribution:
        "Designed and developed ClassFuse from its product experience to its formatting workflow, building a complete developer tool with JSX/TSX parsing, Tailwind-aware class cleanup, a focused editor workspace, formatting history, and a responsive product landing page.",

    features: [
        "Format complete React component source instead of manually cleaning individual class strings",
        "Support both JSX and TSX through dedicated parser selection",
        "Reorder supported Tailwind CSS utilities into a consistent format",
        "Remove duplicate utility classes and normalize unnecessary whitespace",
        "Keep formatting scoped to supported static class and className values",
        "Preserve component structure, imports, props, hooks, event handlers, and application logic",
        "Preserve dynamic expressions and component-specific configurations, including Motion props",
        "Review original source and formatted output in a focused editor workspace",
        "Handle unsupported or mismatched source input without replacing the original code",
        "Keep recent formatting sessions available through private history",
        "Support account-based access and a dedicated workspace experience",
        "Provide light and dark themes",
        "Deliver responsive layouts across desktop, tablet, and mobile",
        "Use purposeful motion and interaction feedback throughout the product",
    ],

    media: {
        type: "image",
        src: "/projects/classfuse/classfuse_hero.webp",
        alt: "ClassFuse developer tool showing its Tailwind CSS component formatting experience",
    },

    links: {
        live: "https://class-fuse.vercel.app/",
       
    },

    presentation: {
        mode: "product",
        variant: "interface",
        emphasis: "interface",
        density: "comfortable",
    },

    motion: {
        entrance: "productReveal",
        media: "mediaReveal",
        hover: "mediaScale",
        scroll: "softDepth",
    },

    status: "published",
    order: 1,
    featured: true,

    content: {
        context: true,
        approach: true,
        design: true,
        engineering: true,
        motion: true,
        responsive: true,
        showcase: true,
        reflection: true,
    },

    story: {
        context: {
            statement:
                "Formatting a React component should not mean manually fixing every Tailwind CSS class.",

            body: [
                "Tailwind CSS makes styling interfaces fast, but component source can become difficult to scan when utility classes are inconsistent, duplicated, spread across multiple lines, or arranged without a predictable order.",

                "Cleaning individual class strings is useful, but real development happens inside complete components. Developers also need to work around imports, JSX structure, props, conditional rendering, event handlers, hooks, and dynamic expressions.",

                "ClassFuse addresses this broader problem with a component-first formatting workflow. Developers can provide complete JSX or TSX source, format supported Tailwind class values, and review cleaner output without intentionally changing how their component works.",
            ],
        },

        approach: [
            {
                title: "Component-first formatting",
                body:
                    "Rather than limiting the experience to isolated class strings, ClassFuse works with complete React component source. This makes the workflow more relevant to everyday development tasks.",
            },

            {
                title: "Preserve what matters",
                body:
                    "Formatting should improve readability without rewriting application behavior. The formatter keeps component logic, imports, props, hooks, handlers, and dynamic expressions intact while applying cleanup to supported static class values.",
            },

            {
                title: "Dedicated JSX and TSX parsing",
                body:
                    "Separate parser configurations support JSX and TSX input. Developers can choose the appropriate source format instead of relying on a single parser configuration for every component.",
            },

            {
                title: "Predictable Tailwind cleanup",
                body:
                    "Tailwind-aware formatting organizes supported utility classes, removes duplicates, and normalizes unnecessary whitespace to make className values easier to scan and maintain.",
            },

            {
                title: "A focused review workflow",
                body:
                    "The workspace keeps the original source and formatted result central to the experience. Developers can inspect the transformation before reusing the cleaned component.",
            },

            {
                title: "Reliable failure handling",
                body:
                    "Unsupported or mismatched input should not silently replace the original source. The formatting workflow reports failures while keeping the user's original code intact.",
            },
        ],

        design: {
            statement:
                "A focused developer workspace where code remains the primary visual element.",

            body:
                "The product design follows a clear hierarchy between the source editor, formatting actions, and resulting output. Typography, spacing, contrast, and restrained surface treatments help developers concentrate on their code rather than decorative interface elements. The same visual language carries across the landing page, formatter workspace, and supporting application screens. Light and dark themes maintain consistent readability and semantic contrast.",
        },

        engineering: [
            {
                title: "Next.js application architecture",
                body:
                    "Built with Next.js App Router, React, and JavaScript. The application separates its landing experience, formatter workspace, supporting pages, and server-side formatting functionality into maintainable parts.",
            },

            {
                title: "JSX and TSX source parsing",
                body:
                    "Dedicated parser configurations handle the two supported React source formats. Parser selection keeps source interpretation explicit and helps prevent mismatched input from being processed as the wrong syntax.",
            },

            {
                title: "Component-safe formatting",
                body:
                    "The formatter operates on complete component source while limiting Tailwind cleanup to supported static class and className values. Dynamic expressions, component logic, hooks, handlers, imports, and unrelated props are preserved.",
            },

            {
                title: "Tailwind-aware class organization",
                body:
                    "Tailwind CSS formatting uses its dedicated ordering integration to produce consistent utility sequences. Duplicate utilities and unnecessary whitespace are cleaned up without turning the formatter into a general application-code refactoring tool.",
            },

            {
                title: "Workspace state and history",
                body:
                    "Redux Toolkit supports predictable application state across the workspace. Recent formatting sessions are retained in private history, allowing users to revisit previous source and formatted results.",
            },

            {
                title: "Account and application experience",
                body:
                    "The application includes account access and supporting workspace routes, bringing the formatter into a more complete product experience rather than leaving it as an isolated utility.",
            },

            {
                title: "Theme-aware interface",
                body:
                    "Theme management supports light and dark experiences while keeping editor readability, semantic colors, and interface contrast consistent.",
            },
        ],

        motion: {
            statement:
                "Motion that explains the product, supports the workflow, and gives the interface a distinct identity.",

            body:
                "Motion is used as part of the product experience rather than as decoration. The landing page introduces the formatting problem and demonstrates the transformation through coordinated visual sequences. Within the interface, transitions and interaction feedback remain short and purposeful so that the code stays readable and the primary task remains uninterrupted.",

            principles: [
                {
                    title: "Progressive product storytelling",
                    body:
                        "The landing page introduces the problem, demonstrates the formatting experience, and guides visitors toward the tool through connected section transitions and carefully paced reveals.",
                },

                {
                    title: "Transformation-focused demonstrations",
                    body:
                        "Curated code examples communicate the difference between cluttered and organized Tailwind utilities through visual progression, keeping the transformation understandable without pretending that the demonstration is a live formatter execution.",
                },

                {
                    title: "Purposeful interaction feedback",
                    body:
                        "Buttons, navigation, icons, and interactive elements use restrained hover, focus, and press feedback. Animations reinforce interaction states rather than competing with the content.",
                },

                {
                    title: "Layered visual composition",
                    body:
                        "The landing page uses controlled depth, overlapping visual elements, and carefully arranged content layers to create a more engaging product presentation without unnecessary decoration.",
                },

                {
                    title: "Scroll-driven transitions",
                    body:
                        "Motion connects important landing-page sections through subtle entrance reveals, controlled parallax, and progressive visual changes. The movement remains intentional rather than continuously animating every element.",
                },

                {
                    title: "Performance and accessibility",
                    body:
                        "Animations respect reduced-motion preferences and avoid unnecessary looping or excessive movement. Responsive behavior and readable content remain priorities across screen sizes.",
                },
            ],
        },

        responsive: {
            desktop:
                "A spacious developer workspace gives the source editor, formatting controls, and resulting output enough room to remain clear and easy to compare. The landing page uses wider content compositions and layered product demonstrations without allowing sections to become unnecessarily stretched.",

            tablet:
                "The layout adjusts editor proportions, navigation, section spacing, and supporting content for narrower viewports. Primary controls remain accessible and the source-to-output relationship stays understandable.",

            mobile:
                "A vertically organized experience prioritizes the source editor, formatting actions, and output. Navigation, controls, typography, and interactive elements adapt to smaller screens while animations remain restrained and readable.",
        },

        showcase: [
           {
    type: "image",
    src: "/projects/classfuse/gallery/howitswork.webp",
    alt: "ClassFuse how-it-works section illustrating the step-by-step workflow for formatting React components and organizing Tailwind CSS classes.",
    caption:
        "How it works — a simple workflow for transforming cluttered utility classes into clean, readable code.",
},
    {
        type: "image",
        src: "/projects/classfuse/gallery/classfuse-tool.webp",
        alt: "ClassFuse landing page introducing the Tailwind CSS formatting tool and its code readability benefits.",
        caption:
            "ClassFuse — making complex Tailwind utility classes cleaner and easier to read.",
    },
    {
        type: "image",
        src: "/projects/classfuse/gallery/JSX_component_cleaned_up.webp",
        alt: "ClassFuse formatting workspace displaying a React JSX component with its cleaned and organized Tailwind CSS classes.",
        caption:
            "JSX formatting — transforming complete React components into readable, consistent code.",
    },
    {
        type: "image",
        src: "/projects/classfuse/gallery/TSX_component_cleaned_up.webp",
        alt: "ClassFuse editor displaying a formatted TypeScript React component with organized Tailwind CSS utilities.",
        caption:
            "TSX formatting — bringing the same structured formatting experience to TypeScript components.",
    },
    {
        type: "image",
        src: "/projects/classfuse/gallery/Preserve_Component_history_saved.webp",
        alt: "ClassFuse workspace showing a previously formatted React component preserved in saved formatting history.",
        caption:
            "Saved history — keeping previous formatting sessions accessible for later reference.",
    },
],

        reflection: {
            statement:
                "A small formatting task becomes a more useful developer tool when the complete component workflow is considered.",

            worked: [
                "Moving from isolated class-string cleanup to complete component formatting made the product more relevant to real React development workflows.",

                "Keeping formatting scoped to supported static class values helped establish a clear boundary between code formatting and application logic.",

                "Dedicated JSX and TSX parser selection made source handling more explicit and improved the overall formatting workflow.",

                "A focused source-and-output workspace made it easier to understand, inspect, and reuse formatting results.",

                "A consistent design system, responsive layouts, and restrained motion helped connect the landing page with the actual product experience.",

                "Treating error handling and preservation of original source as part of the product experience made reliability a core design consideration.",
            ],

            improve:
                "Future opportunities include deeper editor integrations, additional developer workflow integrations, and broader language and syntax support while maintaining the core principle: improve code readability without unexpectedly changing component behavior.",
        },
    },
}

,

{
    id: "spendwise",
    number: "02",
    name: "Spendwise",
    slug: "spendwise",
    category: "product",
    categoryLabel: "Web App",

    description:
        "A shopping planning and price comparison web app that helps people organize shopping lists, compare available prices, estimate costs, and make more informed purchasing decisions.",

    role: "Frontend Developer",

    year: "2026",

    technologies: [
        "Next.js",
        "React",
        "JavaScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "Motion",
        "Lenis",
        "Cheerio",
        "ApexCharts",
        "Lucide React",
        "React Icons",
    ],

    contribution:
        "Designed and developed the frontend experience for a shopping platform centered on list management, product information extraction, supported price comparison, and spending visibility. Focused on responsive interfaces, reusable components, state management, and interactive user experiences.",

    features: [
        "Shopping list creation and management",
        "Product addition through product information and URLs",
        "Product information extraction from supported product pages",
        "Current price comparison across supported sources",
        "Shopping list totals and budget planning",
        "Purchase tracking and spending visibility",
        "Duplicate protection across shopping workflows",
        "Responsive dashboard and list-detail interfaces",
        "Spending visualizations",
        "Light and dark theme support",
    ],

    media: {
        type: "image",
        src: "/projects/spendwise/spendwise.webp",
        alt: "Spendwise shopping planning and price comparison interface",
    },

    links: {
        live: "https://spendwise-shop.vercel.app/",
    },

    presentation: {
        mode: "product",
        variant: "split",
        emphasis: "interface",
        density: "comfortable",
    },

    motion: {
        entrance: "productReveal",
        media: "mediaReveal",
        hover: "mediaScale",
        scroll: "softDepth",
    },

    status: "published",
    order: 2,
    featured: false,

    content: {
        context: true,
        approach: true,
        design: true,
        engineering: true,
        motion: true,
        responsive: true,
        showcase: true,
        reflection: true,
    },

    story: {
        context: {
            statement:
                "Plan your shopping. Compare your options. Spend with more confidence.",

            body: [
                "Shopping across local stores and online marketplaces can make it difficult to compare prices, organize purchases, and stay within a budget. Without a clear plan, people may overlook better-value options or lose track of what they still need to buy.",

                "Spendwise brings shopping lists, product information, price comparison, and spending visibility into one workspace. The experience is designed to help users organize their needs, evaluate available options, and understand expected costs before making purchasing decisions.",
            ],
        },

        approach: [
            {
                title: "Start with a shopping list",
                body:
                    "A list-first workflow gives users a central place to organize intended purchases. Instead of managing product decisions separately, they can keep related items together and review their shopping plans in one place.",
            },

            {
                title: "Make product information useful",
                body:
                    "Users can add product information through supported URLs. The extraction workflow helps turn available product-page information into structured data that can be used within the shopping experience.",
            },

            {
                title: "Compare available prices",
                body:
                    "Supported price information helps users evaluate purchasing options before choosing a product. Comparisons are based on available data rather than a promise of universal retailer coverage or continuous price monitoring.",
            },

            {
                title: "Keep shopping organized",
                body:
                    "List totals, item management, and spending-related views connect individual products with the wider shopping plan. The interface helps users review their intended purchases and available information without making everyday shopping unnecessarily complicated.",
            },
        ],

        design: {
            statement:
                "Make shopping information easier to understand and act on.",

            body:
                "The interface centers on shopping lists and their products. Clear visual hierarchy helps users distinguish product details, prices, totals, and primary actions. Dashboard and list-detail views organize related information into a consistent experience, with responsive layouts that remain practical on smaller screens.",
        },

        engineering: [
            {
                title: "Next.js and React",
                body:
                    "Built with Next.js 16, React 19, and JavaScript. The application uses reusable components and structured UI workflows to organize shopping-related screens and interactions.",
            },

            {
                title: "Centralized state management",
                body:
                    "Redux Toolkit and React Redux coordinate application state across shopping lists, product workflows, and interface interactions, helping keep related UI behavior consistent.",
            },

            {
                title: "Product information extraction",
                body:
                    "Cheerio supports parsing supported product pages to extract useful information from URLs. The extraction process accounts for differences between supported page structures instead of assuming every retailer provides identical data.",
            },

            {
                title: "Price and spending visualization",
                body:
                    "The application brings available product prices and shopping totals into the decision-making workflow. ApexCharts supports data visualization where applicable, helping present shopping-related information in a more readable format.",
            },

            {
                title: "Responsive interface architecture",
                body:
                    "Tailwind CSS provides the styling and responsive layout system. The interface adapts across desktop, tablet, and mobile screens while keeping essential shopping information and actions accessible.",
            },
        ],

        motion: {
            statement:
                "Motion should improve feedback, not compete with the task.",

            body:
                "Motion supports interface transitions and component-level feedback, while Lenis provides the smooth-scrolling layer used in the experience. The intention is to make interactions feel connected and responsive without distracting users from shopping lists, product information, or price comparisons.",
        },

        responsive: {
            desktop:
                "A structured layout uses available screen space to present shopping lists, product information, and supporting summaries with clear visual separation.",

            tablet:
                "Content reorganizes as the viewport narrows, preserving the primary shopping workflows and a clear hierarchy of information.",

            mobile:
                "Compact headers, carefully structured content, accessible actions, and responsive spacing help users work with their shopping lists while on the move.",
        },

        showcase: [
            

            {
                type: "image",
                src: "/projects/spendwise/gallery/price-checker.webp",
                alt: "Spendwise product overview showing shopping organization, price comparison, purchase progress, and duplicate-item protection.",
                caption:
                    "An overview of Spendwise's shopping workflow, combining list planning, supported price comparisons, and purchase tracking.",
            },
            {
                type: "image",
                src: "/projects/spendwise/gallery/dashboard.webp",
                alt: "Spendwise shopping lists dashboard displaying shopping statistics, product counts, pending items, and saved lists.",
                caption:
                    "A centralized dashboard for reviewing shopping lists, monitoring item counts, and accessing planned purchases.",
            },
            {
                type: "image",
                src: "/projects/spendwise/gallery/dewali-list.webp",
                alt: "Spendwise shopping list detail page showing individual products, estimated total cost, purchase status, and item filters.",
                caption:
                    "A detailed shopping list view for reviewing products, comparing available prices, and managing pending and purchased items.",
            },


        ],

        reflection: {
            statement:
                "Building a connected shopping experience around planning, product information, and informed decisions.",

            worked: [
                "A list-first workflow connects shopping plans and product information within one interface.",

                "Centralized state management helps coordinate interactions across shopping lists and product workflows.",

                "Product extraction introduces practical data-handling challenges because supported retailers expose information in different ways.",

                "Responsive design keeps the core shopping experience usable across different screen sizes.",
            ],

            improve:
                "The next stage is to strengthen data reliability, improve the consistency of product extraction, and continue refining the shopping workflow based on real usage. I would also evaluate the architecture as the application's data and user requirements grow, while keeping performance, maintainability, and usability central to future improvements.",
        },
    },
}
,

    {
        id: "system-canvas",
        number: "03",
        name: "System Canvas",
        slug: "system-canvas",
        category: "product",
        categoryLabel: "Web App",

        description:
            "A frontend workspace for exploring a structured design-token system, with a visual reference for light and dark themes, interface surfaces, typography, borders, shadows, form controls, and semantic states.",

        role: "Frontend Developer",

        year: "2026",

        technologies: [
            "React",
            "Vite",
            "JavaScript",
            "Tailwind CSS",
            "Redux Toolkit",
            "React Router",
            "Motion",
            "Lenis",
            "React Icons",
        ],

        contribution:
            "Designed and developed the frontend application, including the interactive color and theme workspace, design-token presentation, shared application state, responsive interface, routing, and motion layer.",

        features: [
            "Interactive color and design-token workspace",
            "Light and dark theme color references",
            "Semantic color-token organization",
            "Background, foreground, and layered surface colors",
            "Primary, secondary, and muted text color references",
            "Border, divider, and focus-ring color references",
            "Shadow and elevation references",
            "Form input, placeholder, and validation-state references",
            "Success, warning, error, and informational color references",
            "Button and interactive-state references",
            "Component-level theme previews",
            "Responsive interface",
            "Animated interface interactions",
            "Smooth scrolling experience",
        ],

        media: {
            type: "image",
            src: "/projects/systemcanvas/Systemcanvas.webp",
            alt: "System Canvas design-token workspace showing color and theme-system interfaces",
        },

        links: {
            live: "https://system-canvas-colors.vercel.app/",
        },

        presentation: {
            mode: "product",
            variant: "interface",
            emphasis: "interface",
            density: "comfortable",
        },

        motion: {
            entrance: "productReveal",
            media: "mediaReveal",
            hover: "mediaScale",
            scroll: "softDepth",
        },

        status: "published",
        order: 3,
        featured: false,

        content: {
            context: true,
            approach: true,
            design: true,
            engineering: true,
            motion: true,
            responsive: true,
            showcase: true,
            reflection: true,
        },

        story: {
            context: {
                statement:
                    "A visual workspace for understanding how a design-token system shapes an entire interface.",

                body: [
                    "System Canvas is a React application built to make a structured color and theme system easier to explore through an interactive frontend workspace.",
                    "The project brings foundational design tokens and interface-level styling into one visual environment, helping designers and frontend engineers inspect how colors and semantic roles are organized across a product.",
                    "Its scope includes light and dark theme references alongside interface foundations such as surfaces, typography, borders, shadows, form controls, focus states, and semantic feedback colors, where supported by the application.",
                ],
            },

            approach: [
                {
                    title: "System-first interface",
                    body:
                        "The workspace organizes visual tokens by their role in an interface, making it easier to understand the relationship between foundational colors, semantic tokens, and component-level styling.",
                },

                {
                    title: "Light and dark theme comparison",
                    body:
                        "The theme workspace presents light and dark color references so designers and engineers can inspect how the visual system adapts between different appearance modes.",
                },

                {
                    title: "Semantic token organization",
                    body:
                        "Color references are organized around interface responsibilities, including foregrounds, surfaces, text, borders, interactive elements, and semantic feedback states, rather than treating every color as an unrelated value.",
                },

                {
                    title: "Component-oriented exploration",
                    body:
                        "The workspace connects design-system concepts with practical interface examples, helping users understand how tokens can be applied to controls, forms, and other UI elements.",
                },

                {
                    title: "Interactive presentation",
                    body:
                        "Motion and Lenis provide the animation and scrolling layer for the application, supporting a more engaging way to explore the workspace.",
                },
            ],

            design: {
                statement:
                    "A design-token workspace that connects color foundations with real interface decisions.",

                body:
                    "The design centers on presenting theme information in a structured, readable interface. Instead of showing colors as isolated swatches, the workspace helps users relate color roles to the surfaces, text, borders, controls, and states that make up a complete UI. Light and dark themes are treated as coordinated visual systems, with attention to hierarchy, consistency, and readability.",
            },

            engineering: [
                {
                    title: "React and Vite",
                    body:
                        "React provides the component-based application architecture, while Vite supports the development server and production build workflow.",
                },

                {
                    title: "Tailwind CSS",
                    body:
                        "Tailwind CSS provides the utility-first styling foundation for responsive layouts and interface components, with theme tokens supporting consistent styling across the application.",
                },

                {
                    title: "Design-token architecture",
                    body:
                        "The workspace is structured around reusable color and theme references. The intent is to make visual decisions easier to inspect and maintain rather than scattering unrelated color values throughout interface components.",
                },

                {
                    title: "Light and dark theme foundations",
                    body:
                        "The theme presentation covers the relationship between background and foreground colors, layered surfaces, text hierarchy, borders, and interactive states across light and dark appearances.",
                },

                {
                    title: "Interface states and form controls",
                    body:
                        "The system explores how design tokens can be applied to form fields, placeholders, focus indicators, validation feedback, and semantic states such as success, warning, error, and information.",
                },

                {
                    title: "Redux Toolkit",
                    body:
                        "Redux Toolkit and React Redux provide centralized state management for shared application state and interface behavior.",
                },

                {
                    title: "Client-side routing",
                    body:
                        "React Router supports client-side navigation between application views.",
                },

                {
                    title: "Testing and quality tooling",
                    body:
                        "Vitest is included for automated testing, Oxlint for linting, and Puppeteer Core in the development toolchain for browser-related automation.",
                },
            ],

            motion: {
                statement:
                    "Motion supports exploration without distracting from the design system itself.",

                body:
                    "Motion is used for interface transitions and animated presentation, while Lenis provides smooth scrolling. The motion layer supports the workspace experience without making animation the focus of the color and theme information.",
            },

            responsive: {
                desktop:
                    "The desktop workspace provides room to inspect theme references, semantic color groups, and component examples together, making broader comparisons easier.",

                tablet:
                    "The layout adapts to reduced horizontal space while preserving the hierarchy of theme information and the primary workspace controls.",

                mobile:
                    "The workspace reorganizes for narrow screens, prioritizing readable token references, accessible controls, and the core theme-exploration workflow.",
            },

            showcase: [
                {
                    type: "image",
                    src: "/projects/systemcanvas/gallery/feature.webp",
                    alt: "System Canvas theme comparison interface displaying Light and Dark semantic previews with matching component roles and theme-specific values.",
                    caption:
                        "Compare Light and Dark themes side by side while keeping semantic roles and component structure consistent.",
                },

                {
                    type: "image",
                    src: "/projects/systemcanvas/gallery/export_conditioal_conditional_dark.webp",
                    alt: "System Canvas export panel showing Tailwind CSS v4 options and generated design tokens alongside the theme workspace.",
                    caption:
                        "Configure export options and generate theme-aware CSS variables and design tokens for your project.",
                },

                {
                    type: "image",
                    src: "/projects/systemcanvas/gallery/dark-workspace.webp",
                    alt: "System Canvas design-token workspace showing editable color tokens and synchronized Light and Dark interface previews.",
                    caption:
                        "Edit semantic color tokens and compare how interface components appear across Light and Dark themes.",
                },
            ],

            reflection: {
                statement:
                    "Bringing design-token thinking and frontend implementation into one workspace.",

                worked: [
                    "The project connects a structured visual system with a component-driven React interface.",

                    "Presenting theme references in a dedicated workspace creates a clearer way to inspect design decisions.",

                    "Reusable tokens provide a foundation for keeping interface styling consistent across components and appearance modes.",

                    "Motion and smooth scrolling enhance the experience while keeping the workspace content central.",
                ],

                improve:
                    "Further development could expand the workspace into a more comprehensive design-system reference, with clearer token documentation, side-by-side light and dark comparisons, reusable component previews, and more detailed demonstrations of focus, hover, disabled, validation, and semantic states. Any additional capabilities should be described only once they are implemented and verified in the application.",
            },
        },
    },

 {
        id: "nextjs-master",
        number: "04",
        name: "Next.js Master",
        slug: "nextjs-master",
        category: "product",
        categoryLabel: "Web App",

        description:
            "A Next.js frontend project built around reusable UI patterns, responsive layouts, centralized state, and polished interface interactions.",

        role: "Package Developer",

        year: "2026",

        technologies: [
            "Next.js",
            "React",
            "JavaScript",
            "Tailwind CSS",
            "Redux Toolkit",
            "React Redux",
            "Motion",
            "Lenis",
            "Lucide React",
            "React Icons",
        ],

        contribution:
            "Designed and developed the frontend application using Next.js and React, with reusable UI patterns, centralized state management, responsive Tailwind CSS styling, and Motion-based interactions.",

        features: [
            "Reusable React UI components",
            "Responsive Next.js layouts",
            "Tailwind CSS responsive styling",
            "Centralized application state with Redux Toolkit",
            "Motion-based interface interactions",
            "Smooth scrolling with Lenis",
            "Lightweight icon system with Lucide React and React Icons",
        ],

        media: {
            type: "image",
            src: "/projects/nextjs-master/nextjs-master-hero.webp",
            alt: "Next.js Master responsive web application interface",
        },

        links: {
            live: "https://nextjs-master-setup.vercel.app",
            github: "https://github.com/VishalChoudhary01/NextJS-Master-Setup",
        },

        presentation: {
            mode: "product",
            variant: "interface",
            emphasis: "interface",
            density: "comfortable",
        },

        motion: {
            entrance: "productReveal",
            media: "mediaReveal",
            hover: "mediaScale",
            scroll: "softDepth",
        },

        status: "published",
        order: 4,
        featured: false,

        content: {
            context: true,
            approach: true,
            design: true,
            engineering: true,
            motion: true,
            responsive: true,
            showcase: true,
            reflection: true,
        },

        story: {
            context: {
                statement:
                    "Reusable interfaces, responsive layouts, and a polished interaction layer.",

                body: [
                    "Next.js Master is a frontend application built around reusable UI patterns, centralized application state, and responsive layouts, with a dedicated animation and smooth-scrolling layer.",
                ],
            },

            approach: [
                {
                    title: "Component-driven development",
                    body:
                        "The application is built around reusable React components so interface patterns can be shared instead of repeatedly implemented as isolated markup.",
                },

                {
                    title: "Next.js application structure",
                    body:
                        "Next.js provides the application framework and routing structure while React handles the component architecture and interactive UI.",
                },

                {
                    title: "Centralized state",
                    body:
                        "Redux Toolkit and React Redux provide the state-management layer for application-level state that needs to be shared across components.",
                },

                {
                    title: "Interaction layer",
                    body:
                        "Motion and Lenis provide the animation and scrolling layer, allowing the interface to have richer transitions without changing the underlying component structure.",
                },
            ],

            design: {
                statement:
                    "Reusable components and interaction quality working together.",

                body:
                    "The interface keeps layout, responsive behavior, and interactive states within a consistent component system.",
            },

            engineering: [
                {
                    title: "Next.js and React",
                    body:
                        "The application uses Next.js 16.3.3 with React 19.2.8 as its core frontend framework and component architecture.",
                },

                {
                    title: "Tailwind CSS",
                    body:
                        "Tailwind CSS 4.3.3 provides the styling and responsive layout system used throughout the application.",
                },

                {
                    title: "Redux Toolkit",
                    body:
                        "Redux Toolkit and React Redux provide centralized state management for shared application state.",
                },

                {
                    title: "Motion",
                    body:
                        "Motion is included as the animation system for interface transitions and interactive movement.",
                },

                {
                    title: "Smooth scrolling",
                    body:
                        "Lenis is included to provide the smooth-scrolling layer used by the application.",
                },

                {
                    title: "Interface utilities",
                    body:
                        "Lucide React and React Icons provide the project's iconography while ESLint and the Next.js ESLint configuration support code-quality checks.",
                },
            ],

            motion: {
                statement:
                    "Component-level animation combined with smooth scrolling for a more polished experience.",

                body:
                    "Motion provides the animation layer while Lenis handles smooth scrolling. Together they form an interaction system around the application's React and Next.js architecture.",
            },

            responsive: {
                desktop:
                    "The desktop experience uses the available viewport width for the application's full layout and component hierarchy.",

                tablet:
                    "Layouts and spacing adapt at intermediate viewport sizes while maintaining the main content hierarchy.",

                mobile:
                    "The interface reorganizes into a compact mobile layout while retaining the primary functionality and interaction patterns.",
            },

            showcase: [
                {
                    type: "image",
                    src: "/projects/nextjs-master/gallery/cli-command.webp",
                    alt: "Next.js Master landing page showing the npx setup command and interactive project configuration terminal.",
                    caption:
                        "Start a project with the Next.js Master CLI and configure its foundation.",
                },
                {
                    type: "image",
                    src: "/projects/nextjs-master/gallery/feature.webp",
                    alt: "Next.js Master capabilities section showing state and data options with Redux Toolkit, Zustand, and TanStack Query.",
                    caption:
                        "Compare state-management and server-data options for a generated Next.js project.",
                },
                
                {
                    type: "image",
                    src: "/projects/nextjs-master/gallery/cli-live-command-video.webp",
                    alt: "Next.js Master CLI demo page showing a recorded setup session with chapter navigation.",
                    caption:
                        "Follow a recorded CLI run from the initial command through project generation.",
                },
            ],

            reflection: {
                statement:
                    "Reusable components, centralized state, responsive styling, and motion.",

                worked: [
                    "Reusable components provide a consistent foundation for the interface.",

                    "Redux Toolkit provides a centralized approach for shared application state.",

                    "Motion and Lenis add a dedicated interaction layer without changing the core frontend architecture.",
                ],

                improve:
                    "Further improvements would depend on the application's actual product requirements, particularly around expanding reusable patterns and documenting the component and state architecture as the project grows.",
            },
        },
 },
    {
        id: "trailorride",
        number: "04",
        name: "Trailor Ride",
        slug: "trailorride",
        category: "landing-page",
        categoryLabel: "Landing Page",

        description:
            "A modern motorcycle marketplace landing page built with Next.js and TypeScript, combining immersive visuals, responsive layouts, and custom motion interactions to create a clear, engaging brand experience.",

        role: "Frontend Developer",
        year: "2025",

        technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Motion",
            "Lenis",
            "React Icons",
        ],

        contribution:
            "Implemented the landing page from desktop design references using Next.js and TypeScript. Independently designed and developed the tablet and mobile layouts, added custom animations and scroll-based interactions with Motion, refined reusable UI components, and replaced placeholder Lorem Ipsum content with meaningful copy aligned with the Trailor Ride experience.",

        features: [
            "Responsive motorcycle marketplace landing page",
            "Tablet and mobile layouts independently designed from desktop references",
            "Reusable React components and responsive Tailwind CSS styling",
            "Custom Motion-based interactions and scroll animations",
            "Smooth scrolling with Lenis",
            "Meaningful brand-focused content replacing placeholder copy",
        ],

        media: {
            type: "image",
            src: "/projects/trailorride/trailorride.webp",
            alt: "Trailor Ride motorcycle marketplace landing page",
        },

        links: {
            live: "https://trailor-ride.vercel.app/",
            github: "https://github.com/VishalChoudhary01/Trailor_Ride",
            figma: "https://www.figma.com/design/Z3IQPsEokQ9c2ho1n1wDTC/NextJS-Assignment--Part-1--by-webbywolf--Community---Copy-?node-id=31-6&t=CpdVgMzHMfwUGzZB-1",
        },

        presentation: {
            mode: "product",
            variant: "interface",
            emphasis: "interface",
            density: "comfortable",
        },

        motion: {
            entrance: "productReveal",
            media: "mediaReveal",
            hover: "mediaScale",
            scroll: "softDepth",
        },

        status: "published",
        order: 4,
        featured: false,

        content: {
            context: true,
            approach: true,
            design: true,
            engineering: true,
            motion: true,
            responsive: true,
            showcase: true,
            reflection: true,
        },

        story: {
            context: {
                statement:
                    "A motorcycle marketplace experience shaped around clear storytelling, responsive design, and engaging interactions.",

                body: [
                    "Trailor Ride is a motorcycle-focused landing page created from a desktop Figma design reference. The implementation translates the supplied visual direction into a working Next.js experience while adapting the layout for tablet and mobile screens.",
                    "Beyond matching the desktop reference, the work involved making responsive design decisions independently, refining the content, and adding motion details that support the browsing experience.",
                ],
            },

            approach: [
                {
                    title: "Translate the desktop design",
                    body:
                        "Used the supplied Figma reference as the visual foundation, translating its page structure, typography, imagery, and content hierarchy into reusable React components.",
                },
                {
                    title: "Design the missing breakpoints",
                    body:
                        "The supplied reference focused on desktop. Tablet and mobile layouts were independently designed and implemented to preserve the content hierarchy and usability at narrower widths.",
                },
                {
                    title: "Make the content meaningful",
                    body:
                        "Replaced placeholder Lorem Ipsum with readable, brand-focused copy so the page communicates a coherent motorcycle marketplace experience.",
                },
                {
                    title: "Add purposeful interaction",
                    body:
                        "Introduced Motion-based transitions and scroll interactions to make the experience feel more engaging while keeping the content and primary actions clear.",
                },
            ],

            design: {
                statement:
                    "A desktop-led visual direction adapted into a coherent responsive experience.",

                body:
                    "The implementation follows the supplied Figma direction for the desktop layout, including its blue action accents, typography hierarchy, visual sections, and image-led composition. Tablet and mobile layouts were designed to maintain that identity while adapting spacing, stacking, and content flow to smaller screens.",
            },

            engineering: [
                {
                    title: "Next.js and TypeScript",
                    body:
                        "Built the frontend with Next.js and TypeScript, using React components to keep the page structure modular and maintainable.",
                },
                {
                    title: "Reusable UI components",
                    body:
                        "Structured repeated page patterns as reusable components to make the implementation easier to refine and keep consistent.",
                },
                {
                    title: "Responsive styling",
                    body:
                        "Used Tailwind CSS to implement desktop, tablet, and mobile layouts, including the responsive decisions that were not supplied in the original design reference.",
                },
                {
                    title: "Motion interactions",
                    body:
                        "Used Motion for interface transitions and scroll-based animation, adding feedback and pacing without making animation the focus of the content.",
                },
                {
                    title: "Smooth scrolling",
                    body:
                        "Integrated Lenis to provide the smooth-scrolling behavior used by the landing page.",
                },
            ],

            motion: {
                statement:
                    "Custom motion details give the page a more engaging rhythm.",

                body:
                    "Motion is used to support the page's visual storytelling through entrance transitions, scroll-linked reveals, and interactive feedback. The effects complement the responsive layout rather than replacing or delaying access to the content.",
            },

            responsive: {
                desktop:
                    "The desktop implementation follows the supplied Figma composition, including its wide hero, image-led sections, and multi-column content layouts.",

                tablet:
                    "Tablet layouts were designed independently, adjusting widths, spacing, and section composition so the desktop content remains clear and balanced.",

                mobile:
                    "Mobile layouts were also designed independently, reorganizing desktop sections into a compact vertical flow with readable typography and accessible actions.",
            },

            showcase: [
                {
                    type: "image",
                    src: "/projects/trailorride/trailorride.webp",
                    alt: "Trailor Ride landing page overview",
                    caption:
                        "Trailor Ride — responsive motorcycle marketplace landing page.",
                },
            ],

            reflection: {
                statement:
                    "Turning a desktop-only reference into a complete responsive landing page.",

                worked: [
                    "The desktop reference provided a clear visual foundation for implementation.",
                    "Designing tablet and mobile layouts independently extended the work beyond direct desktop translation.",
                    "Replacing placeholder content made the page feel more coherent and aligned with its subject.",
                    "Motion interactions added visual polish while preserving the page's core browsing flow.",
                ],

                improve:
                    "The next improvements could include richer project-specific showcase captures across breakpoints and documenting additional interaction details to make the responsive and motion decisions easier to review.",
            },
        },
    },
{
    id: "devlopme",
    number: "05",
    name: "DEVLOP.ME",
    slug: "devlopme",
    category: "portfolio",
    categoryLabel: "Portfolio Website",

    description:
        "An interactive developer portfolio built with React and Vite, translating a desktop Figma design into a complete responsive experience with independently designed mobile and tablet layouts, original animations, and interactive experiences.",

    role: "Frontend Developer",
    year: "2026",

    technologies: [
        "React",
        "Vite",
        "JavaScript",
        "Tailwind CSS 4",
        "Motion",
        "Matter.js",
        "Lenis",
        "Oxlint",
    ],

    contribution:
        "Developed the portfolio from a supplied desktop Figma design, independently designing tablet and mobile layouts without additional design references. Conceptualized and implemented original animations and interactions using Motion and Matter.js. Built reusable React components, a centralized Tailwind CSS design system, and responsive experiences across all screen sizes.",

    features: [
        "Desktop implementation from the supplied Figma design",
        "Independently designed tablet and mobile layouts",
        "Original animation concepts and custom interactions",
        "Custom brand mark, favicon, and animated initial loader",
        "Reusable React components and responsive layouts",
        "Motion-powered hero and viewport-triggered reveals",
        "Interactive skills carousel with touch and keyboard controls",
        "Matter.js-powered physics-based technology badges",
        "Animated work process cards with interactive tilt",
        "Desktop scroll progress and navigation",
        "Mobile section-aware reading progress",
        "Lenis smooth scrolling and animated navigation",
        "Perspective-based footer animation",
        "Centralized Tailwind CSS design tokens",
        "Reduced-motion support",
    ],

    media: {
        type: "image",
        src: "/projects/develop-me/develop-me.webp",
        alt: "DEVLOP.ME interactive developer portfolio",
    },

    links: {
        live: "https://modern-develop-me.vercel.app",
        github: "https://github.com/VishalChoudhary01/Develop-Me",
        figma: "https://www.figma.com/design/YqKvEpy8qVD9uYgaXKhwVa/Portfolio--Copy-?node-id=73-446&t=6QtX70n9MVcfQXOM-1",
    },

    presentation: {
        mode: "product",
        variant: "interface",
        emphasis: "interface",
        density: "comfortable",
    },

    motion: {
        entrance: "productReveal",
        media: "mediaReveal",
        hover: "mediaScale",
        scroll: "softDepth",
    },

    status: "published",
    order: 5,
    featured: true,

    content: {
        context: true,
        approach: true,
        design: true,
        engineering: true,
        motion: true,
        responsive: true,
        showcase: true,
        reflection: true,
    },

    story: {
        context: {
            statement:
                "A personal portfolio showcasing responsive design and original interactions.",

            body: [
                "DEVLOP.ME is a developer portfolio built from a supplied desktop Figma design. I independently designed the tablet and mobile layouts without additional Figma references.",

                "I also conceptualized and developed the animations and interactions, bringing the experience to life through Motion, Matter.js, and Lenis.",
            ],
        },

        approach: [
            {
                title: "Desktop Figma implementation",
                body:
                    "Translated the supplied desktop design into a functional React experience, maintaining its visual hierarchy, typography, spacing, and composition.",
            },
            {
                title: "Independent responsive design",
                body:
                    "Designed and implemented tablet and mobile layouts independently without Figma references, adapting typography, spacing, section composition, and interactions for smaller screens.",
            },
            {
                title: "Original motion and interactions",
                body:
                    "Developed animation concepts through my own creative thinking, implementing custom reveals, spring transitions, physics-based interactions, and scroll animations.",
            },
            {
                title: "Reusable frontend system",
                body:
                    "Built modular React components and centralized Tailwind CSS 4 tokens for consistent styling, typography, and responsive layouts.",
            },
        ],

        design: {
            statement:
                "A bold visual identity extended through independent responsive design and motion.",

            body:
                "The desktop Figma design established the visual direction. I independently adapted it for tablet and mobile while maintaining its identity. The visual system combines expressive typography, black and off-white surfaces, electric-lime accents, and consistent design tokens.",
        },

        engineering: [
            {
                title: "React + Vite",
                body:
                    "Built a modular frontend using React 19, Vite 8, and JavaScript, organizing reusable components, layouts, sections, and content constants.",
            },
            {
                title: "Tailwind CSS 4",
                body:
                    "Created a centralized design system for colors, typography, spacing, and responsive styling using custom theme tokens.",
            },
            {
                title: "Motion interactions",
                body:
                    "Implemented original animation concepts through viewport reveals, spring transitions, card tilt, and scroll-based interactions.",
            },
            {
                title: "Matter.js physics",
                body:
                    "Created an interactive technology badge composition with physics-based movement, collisions, and realistic settling.",
            },
            {
                title: "Lenis scrolling",
                body:
                    "Integrated smooth scrolling with desktop progress navigation and a section-aware mobile reading indicator.",
            },
            {
                title: "Responsive implementation",
                body:
                    "Independently adapted the desktop design for tablet and mobile, refining layouts, typography, carousel behavior, and touch interactions.",
            },
        ],

        motion: {
            statement:
                "Original motion makes the experience feel alive and interactive.",

            body:
                "Animation concepts were independently explored and implemented rather than supplied in the Figma design. Motion powers the hero reveal, viewport-triggered highlights, carousel transitions, card interactions, and reading progress. Matter.js handles physics-based badge interactions, while Lenis supports smooth scrolling and Motion drives the footer's perspective-based entrance.",
        },

        responsive: {
            desktop:
                "Implemented the supplied desktop Figma design, preserving its visual composition, typography, and layout while adding original interactions.",

            tablet:
                "Independently designed the tablet layout without Figma references, adapting spacing, typography, carousel geometry, and section composition.",

            mobile:
                "Independently designed the mobile experience with responsive typography, compact navigation, touch-friendly controls, and section-aware reading progress.",
        },

        showcase: [
            {
                type: "image",
                src: "/projects/develop-me/develop-me.webp",
                alt: "DEVLOP.ME portfolio desktop overview",
                caption:
                    "DEVLOP.ME — responsive design with original motion and interactions.",
            },
            {
                type: "image",
                src: "/projects/develop-me/gallery/physic-based-pilled.webp",
                alt: "DEVLOP.ME Physics-based Pilled Elements",
                caption:
                    "DEVLOP.ME — responsive design with original motion and interactions.",
            },
            {
                type: "image",
                src: "/projects/develop-me/gallery/reveal-footer.webp",
                alt: "DEVLOP.ME Revealing Footer with Perspective-based Animation",
                caption:
                    "DEVLOP.ME — responsive design with original motion and interactions.",
            },
           
        ],

        reflection: {
            statement:
                "Extending a desktop design into a complete responsive experience.",

            worked: [
                "Translated the supplied Figma design into a functional React experience.",
                "Designed tablet and mobile layouts independently without Figma references.",
                "Created original animation concepts and custom interactions.",
                "Used Matter.js to introduce distinctive physics-based interactions.",
                "Built reusable components and centralized design tokens.",
                "Refined responsive layouts and interaction behavior across devices.",
            ],

            improve:
                "Future improvements include integrating real contact form delivery, replacing placeholder content and contact details, expanding responsive project showcases, and further optimizing animation performance.",
        },
    },
},
{
    id: "ramayana-journey",
    number: "06",
    name: "Ramayana Journey Map",
    slug: "ramayana-journey",
    category: "interactive-experience",
    categoryLabel: "Interactive Map Experience",

    description:
        "An interactive geographical journey through the Ramayana, connecting 41 story locations across 13 chapters with animated map routes, bilingual storytelling, and natural voice narration.",

    role: "Frontend Developer",
    year: "2026",

    technologies: [
        "React 19",
        "Vite 8",
        "JavaScript",
        "Tailwind CSS 4",
        "Motion",
        "MapLibre GL JS",
        "Three.js",
        "Lucide React",
        "Python",
        "edge-tts",
        "Oxlint",
    ],

    contribution:
        "Developed an interactive Ramayana journey using React, MapLibre GL, and Three.js. Built custom geographical route layers, synchronized animated journey trails, and a chronological storytelling experience spanning 41 locations and 13 chapters. Implemented bilingual English and Hindi content, pre-generated neural voice narration, and ambient audio playback. Structured geographical data to distinguish traditional associations, approximate references, and identifiable present-day locations.",

    features: [
        "Interactive geographical map powered by MapLibre GL",
        "41 story locations organized across 13 chapters",
        "Custom geographical route rendering with MapLibre layers",
        "Three.js-powered animated route trails and glowing journey particles",
        "Multiple journey paths for Shri Ram, Hanuman, Sita, and Lava–Kusha",
        "Animated map camera transitions between story locations",
        "Custom location markers, labels, and overlapping marker groups",
        "Geographical context and location identification confidence notes",
        "Ram Setu / Adam's Bridge geographical connector",
        "Interactive location information panel with story events",
        "Chapter-based journey timeline with animated progress",
        "Searchable directory of all journey locations",
        "Guided journey playback with pause and resume controls",
        "Adjustable playback speed and time at each location",
        "Automatic narration synchronized with journey playback",
        "Pre-generated Hindi and Indian English voice narration",
        "Narration transcripts and individual playback controls",
        "Ambient Indian Tanpura background music",
        "Audio volume controls and narration-aware music ducking",
        "English and Hindi interface localization",
        "Light and dark themes",
        "Interactive map zoom, rotation, tilt, and reset controls",
        "Responsive desktop and mobile interface",
        "Keyboard navigation and reduced-motion support",
        "Custom Om-inspired branding and animated introduction",
    ],

    media: {
        type: "image",
        src: "/projects/ramayan/ramayan.webp",
        alt: "Ramayana interactive geographical journey map",
    },

    links: {
        live: "https://ramayan-journey.vercel.app",
    },

    presentation: {
        mode: "product",
        variant: "interface",
        emphasis: "interface",
        density: "comfortable",
    },

    motion: {
        entrance: "productReveal",
        media: "mediaReveal",
        hover: "mediaScale",
        scroll: "softDepth",
    },

    status: "published",
    order: 6,
    featured: true,

    content: {
        context: true,
        approach: true,
        design: true,
        engineering: true,
        motion: true,
        responsive: true,
        showcase: true,
        reflection: true,
    },

    story: {
        context: {
            statement:
                "Exploring the Ramayana through geography, interactive storytelling, and motion.",

            body: [
                "Ramayana Journey Map is an interactive geographical experience that connects the events of the Ramayana with their present-day geographical references.",

                "The experience brings together interactive mapping, animated journey routes, chronological storytelling, and natural voice narration to make the epic easier to explore place by place.",

                "It covers 41 story locations across 13 chapters, including Shri Ram's journey, Hanuman's journey to Lanka, the return to Ayodhya, Sita's exile, and the legacy of Lava and Kusha.",
            ],
        },

        approach: [
            {
                title: "Geographical storytelling",
                body:
                    "Structured the Ramayana into chronological chapters and geographical story locations, connecting each stop with its narrative context, present-day reference, and associated events.",
            },
            {
                title: "Interactive mapping",
                body:
                    "Integrated MapLibre GL to create an interactive geographical experience with custom markers, dynamic camera transitions, and independently rendered journey paths.",
            },
            {
                title: "Animated route visualization",
                body:
                    "Combined MapLibre route layers with a Three.js overlay to create animated journey trails, glowing particles, and synchronized location-to-location transitions.",
            },
            {
                title: "Bilingual storytelling",
                body:
                    "Implemented English and Hindi content systems with localized location descriptions, chapter information, events, and narration scripts.",
            },
            {
                title: "Natural voice narration",
                body:
                    "Created pre-generated Hindi and Indian English narration recordings for the journey locations and synchronized automatic playback with the active story location.",
            },
            {
                title: "Geographical accuracy",
                body:
                    "Structured location records with present-day references and identification notes. Distinguished traditional associations and approximate regions from locations with identifiable geographical anchors, avoiding unsupported exact map points.",
            },
        ],

        design: {
            statement:
                "An immersive geographical experience inspired by the visual language of an ancient epic.",

            body:
                "The interface combines an earthy forest-green foundation with warm gold accents, subtle atmospheric backgrounds, and carefully differentiated journey paths. The map remains the central visual element, while the location panel and timeline provide the narrative context without overwhelming the geographical experience. Custom Om-inspired branding introduces the journey.",
        },

        engineering: [
            {
                title: "React + Vite",
                body:
                    "Built the application using React 19, Vite 8, and JavaScript. Organized the experience into reusable components, custom hooks, geographical data modules, and localization systems.",
            },
            {
                title: "MapLibre GL JS",
                body:
                    "Implemented the interactive map, geographical camera navigation, custom location markers, map styling, route GeoJSON layers, and responsive map controls.",
            },
            {
                title: "Three.js visualization",
                body:
                    "Developed a transparent WebGL overlay aligned with MapLibre's coordinate projection. Used dynamic geometries, particle meshes, glow effects, and animated trails to visualize journey progression.",
            },
            {
                title: "Route geometry system",
                body:
                    "Developed reusable geographical calculations and route generation utilities to connect identifiable journey locations and render different narrative paths.",
            },
            {
                title: "Structured journey data",
                body:
                    "Separated location records, chapter definitions, route groups, journey legs, and geographical features into dedicated data modules for maintainability.",
            },
            {
                title: "Motion interactions",
                body:
                    "Implemented animated interface entrances, location transitions, timeline progress, and responsive dialog interactions using Motion.",
            },
            {
                title: "Audio and narration system",
                body:
                    "Built reusable audio hooks for narration and ambient music, including playback controls, audio progress synchronization, pause and resume behavior, and narration-aware background music volume.",
            },
            {
                title: "Localization architecture",
                body:
                    "Created a bilingual content system that switches between English and Hindi, keeping location data, chapter content, and interface labels synchronized.",
            },
            {
                title: "Tailwind CSS 4",
                body:
                    "Used Tailwind CSS 4 with the Vite integration alongside the application's existing custom styling and responsive design system.",
            },
        ],

        motion: {
            statement:
                "Motion connects geographical exploration with the progression of the story.",

            body:
                "The experience combines distance-aware MapLibre camera flights with Three.js-powered animated particles and route trails. As the active location changes, the camera transitions to the next geographical anchor while the journey timeline and story panel update. Motion handles interface reveals, location transitions, and dialog animations. Narration progress can also drive the journey animation, ensuring that story playback and geographical movement remain synchronized.",
        },

        responsive: {
            desktop:
                "Provides an immersive map-first experience with a geographical map, location information panel, chapter timeline, map controls, and journey settings.",

            tablet:
                "Adapts the map workspace, information panel, timeline, and control positioning to smaller viewports while maintaining the interactive geographical experience.",

            mobile:
                "Uses a compact map interface with an expandable location panel, mobile-friendly navigation, responsive journey timeline, and touch-accessible map controls.",
        },

        showcase: [
            {
                type: "image",
                src: "/projects/ramayan/ramayan.webp",
                alt: "Ramayana Journey Map complete interactive interface",
                caption:
                    "Ramayana Journey Map — an interactive geographical storytelling experience.",
            },
           
        ],

        reflection: {
            statement:
                "Connecting an ancient epic with modern geographical visualization and interactive storytelling.",

            worked: [
                "Combined MapLibre GL and Three.js into a synchronized geographical visualization.",
                "Organized 41 story locations into 13 chronological chapters.",
                "Developed multiple independently styled narrative journey paths.",
                "Implemented animated map transitions and geographical route particles.",
                "Created bilingual English and Hindi storytelling.",
                "Integrated pre-generated natural voice narration and ambient music.",
                "Structured geographical records with identification and confidence notes.",
                "Built reusable React components and dedicated custom hooks.",
                "Implemented responsive layouts and reduced-motion support.",
            ],

            improve:
                "Future improvements could include a dedicated geographical research and source methodology section, expanded accessibility for map-based navigation, further route geometry validation, broader automated integration testing, and additional regional language narration.",
        },
    },
},
{
    id: "crypto-tracker",
    number: "07",
    name: "Crypto Tracker",
    slug: "crypto-tracker",
    category: "product",
    categoryLabel: "Web App",

    description:
        "A cryptocurrency dashboard for tracking market prices, exploring trending assets, managing watchlists, and analyzing historical performance.",

    role: "Frontend Developer",
    year: "2025",

    technologies: [
        "React 19",
        "Vite 6",
        "JavaScript",
        "Tailwind CSS 4",
        "Redux Toolkit",
        "RTK Query",
        "React Router 7",
        "Motion",
        "Recharts",
        "Lenis",
        "CoinGecko API",
        "Lucide React",
        "Animateicons",
    ],

    contribution:
        "Built a responsive cryptocurrency dashboard with React, Redux Toolkit, and CoinGecko API. Developed market discovery, trending assets, interactive charts, and persistent watchlists with a focus on usability, visual consistency, and responsive design.",

    features: [
        "CoinGecko-powered cryptocurrency market data",
        "Market table with prices, rankings, volume, market capitalization, and 24-hour changes",
        "Pagination with 10, 20, 50, and 100 assets per page",
        "Sorting by market capitalization and trading volume",
        "Debounced cryptocurrency search with keyboard-accessible suggestions",
        "Trending asset discovery powered by CoinGecko",
        "Currency selection: INR, USD, EUR, and GBP",
        "Detailed cryptocurrency information modal",
        "Interactive charts for price, market capitalization, and trading volume",
        "Historical chart ranges from 24 hours to one year",
        "Personal watchlist with add and remove interactions",
        "Watchlist persistence through browser local storage",
        "Market quote refresh for saved assets",
        "Watchlist sorting by price, volume, performance, rank, and name",
        "Custom dropdowns, search suggestions, and toast notifications",
        "Theme-aware light and dark interfaces",
        "Custom animated branding and favicon",
        "Responsive market tables, trending cards, and mobile watchlists",
        "Branded three-ring loader with loading and error states",
        "Smooth scrolling and restrained interface animations",
        "Configurable API retries and request caching",
    ],

    media: {
        type: "image",
        src: "/projects/crypto-tracker/crypto-tracker.webp",
        alt: "CryptoTracker dashboard displaying cryptocurrency prices, rankings, and market trends",
    },

    links: {
        live: "https://crypto-currency-trackers.vercel.app",
        github: "https://github.com/VishalChoudhary01/Crypto-Tracker",
    },

    presentation: {
        mode: "product",
        variant: "interface",
        emphasis: "interface",
        density: "comfortable",
    },

    motion: {
        entrance: "productReveal",
        media: "mediaReveal",
        hover: "mediaScale",
        scroll: "softDepth",
    },

    status: "published",
    order: 7,
    featured: true,

    content: {
        context: true,
        approach: true,
        design: true,
        engineering: true,
        motion: true,
        responsive: true,
        showcase: true,
        reflection: true,
    },

    story: {
        context: {
            statement: "Explore crypto markets with clarity.",

            body: [
                "Tracking cryptocurrency prices, trends, and performance across multiple sources can make market research difficult.",

                "CryptoTracker brings market data, trending assets, historical charts, and personal watchlists into one responsive dashboard.",

                "INR is the default display currency, with support for USD, EUR, and GBP.",
            ],
        },

        approach: [
            {
                title: "Market overview",
                body:
                    "Present asset prices, rankings, trading volume, market capitalization, and daily performance in one view.",
            },
            {
                title: "Smart search",
                body:
                    "Find cryptocurrencies through debounced search and keyboard-accessible suggestions.",
            },
            {
                title: "Trending assets",
                body:
                    "Combine CoinGecko trending results with market quotes for quick asset discovery.",
            },
            {
                title: "Personal watchlist",
                body:
                    "Save assets, refresh their market quotes, and sort them using multiple market metrics.",
            },
            {
                title: "Historical insights",
                body:
                    "Explore price, market capitalization, and trading volume through interactive charts.",
            },
            {
                title: "Reliable data",
                body:
                    "Use API caching, configurable retries, and clear loading and error states.",
            },
        ],

        design: {
            statement: "A focused dashboard for market insights.",

            body:
                "Built around Sumi charcoal, Celadon accents, and balanced contrast. Distinct light and dark themes, restrained translucent surfaces, clear financial typography, and consistent spacing keep market data at the center of the experience.",
        },

        engineering: [
            {
                title: "React architecture",
                body:
                    "Structured the React 19 and Vite application into reusable pages, components, and shared interface systems.",
            },
            {
                title: "CoinGecko integration",
                body:
                    "Connected market, trending, search, asset detail, and historical chart endpoints.",
            },
            {
                title: "State and data management",
                body:
                    "Used Redux Toolkit and RTK Query for shared state, API caching, loading states, and retry handling.",
            },
            {
                title: "Persistent watchlist",
                body:
                    "Implemented local storage persistence, duplicate protection, quote updates, and flexible sorting.",
            },
            {
                title: "Data visualization",
                body:
                    "Built responsive Recharts visualizations for prices, market capitalization, and trading volume.",
            },
            {
                title: "Reusable UI components",
                body:
                    "Created custom dropdowns, search suggestions, toast notifications, loaders, and shared controls.",
            },
            {
                title: "Motion and interactions",
                body:
                    "Integrated Motion for transitions, interaction feedback, and branded animations, with reduced-motion support.",
            },
            {
                title: "Smooth scrolling",
                body:
                    "Integrated Lenis for smooth page scrolling while respecting native interactions and reduced-motion preferences.",
            },
            {
                title: "Responsive styling",
                body:
                    "Combined Tailwind CSS 4 and custom design tokens for consistent layouts and theme-aware styling.",
            },
        ],

        motion: {
            statement: "Subtle motion. Clearer interactions.",

            body:
                "Motion enhances navigation, search, table interactions, notifications, and detail transitions. A branded three-ring loader adds visual identity, while reduced-motion preferences keep interactions accessible.",
        },

        responsive: {
            desktop:
                "Detailed market tables, discovery controls, trending cards, and interactive historical charts.",

            tablet:
                "Adapted navigation, controls, spacing, and charts for balanced layouts.",

            mobile:
                "Compact navigation, responsive trending cards, and dedicated watchlist layouts. Tables retain their information through controlled horizontal scrolling where needed.",
        },

        showcase: [
            {
                type: "image",
                src: "/projects/crypto-tracker/gallery/historical-data.webp",
                alt: "Historical cryptocurrency price chart showing market performance over a selected time range",
                caption: "Historical market insights",
            },
            {
                type: "image",
                src: "/projects/crypto-tracker/gallery/trending.webp",
                alt: "Trending cryptocurrency assets with current prices, rankings, and market changes",
                caption: "Discover trending assets",
            },
            {
                type: "image",
                src: "/projects/crypto-tracker/gallery/wishlist.webp",
                alt: "Personal cryptocurrency watchlist displaying saved assets and their market prices",
                caption: "Your personal watchlist",
            },
        ],

        reflection: {
            statement:
                "Clear data matters as much as accurate data.",

            worked: [
                "Integrated multiple CoinGecko endpoints into one dashboard.",
                "Built reusable market controls and accessible search.",
                "Implemented persistent watchlists with flexible sorting.",
                "Created interactive charts with multiple metrics and time ranges.",
                "Established a consistent light and dark theme system.",
                "Combined responsive layouts with accessible motion.",
            ],

            improve:
                "Future iterations could introduce cloud-synced watchlists, price alerts, additional market indicators, expanded analytics, automated testing, and more resilient API rate-limit handling.",
        },
    },
},
{
    id: "luma-field-spotlight",
    number: "08",
    name: "Luma Field",
    slug: "luma-field",
    category: "interactive-experience",
    categoryLabel: "Interactive Experience",

    description:
        "An interactive study in light, shadow, and motion.",

    role: "Frontend Developer",
    year: "2026",

    technologies: [
        "React",
        "Vite",
        "JavaScript",
        "Tailwind CSS 4",
        "Motion",
        "Three.js",
        "Lenis",
    ],

    contribution:
        "A cursor-led visual experience where light reveals just enough to invite curiosity.",

    features: [],

    media: {
        type: "image",
        src: "/projects/luma-field-spotlight/dark-reveal-spot.webp",
        alt: "Luma Field — an atmospheric dark visual experience illuminated by a moving spotlight.",
    },

    links: {
        live: "https://luma-field-spotlight.vercel.app",
        github:
            "https://github.com/VishalChoudhary01/Luma-Field-Spotlight",
    },

    presentation: {
        mode: "product",
        variant: "interface",
        emphasis: "interface",
        density: "comfortable",
    },

    motion: {
        entrance: "productReveal",
        media: "mediaReveal",
        hover: "mediaScale",
        scroll: "softDepth",
    },

    status: "published",
    order: 8,
    featured: true,

    content: {
        context: false,
        approach: false,
        design: false,
        engineering: false,
        motion: true,
        responsive: false,
        showcase: true,
        reflection: false,
    },

    story: {
        context: {
            statement: "",
            body: [],
        },

        approach: [],

        design: {
            statement: "",
            body: "",
        },

        engineering: [],

        motion: {
            statement: "Light becomes the interaction.",

            body:
                "A continuously moving spotlight, responsive cursor movement, and subtle transitions create an experience shaped by light and shadow.",
        },

        responsive: {
            desktop: "",
            tablet: "",
            mobile: "",
        },

        showcase: [
            {
                type: "image",
                src: "/projects/luma-field-spotlight/gallery/spotlight.webp",
                alt: "Luma Field — an interactive study in light and shadow.",
                caption: "An interactive study in light.",
            },
        ],

        reflection: {
            statement: "",
            worked: [],
            improve: "",
        },
    },
},
{
    id: "second-surface",
    number: "09",
    name: "Second Surface",
    slug: "second-surface",
    category: "interactive-experience",
    categoryLabel: "Interactive Experience",

    description:
        "An atmospheric exploration of light, depth, and what may exist beyond a quiet surface.",

    role: "Frontend Developer",
    year: "2026",

    technologies: [
        "React",
        "Vite",
        "JavaScript",
        "Tailwind CSS 4",
        "Motion",
        "Three.js",
        "React Three Fiber",
        "React Three Drei",
        "Lenis",
    ],

    contribution:
        "A canvas-led visual experience shaped by subtle movement, layered depth, and carefully timed transitions.",

    features: [],

    media: {
        type: "image",
        src: "/projects/second-surface/second-surface.webp",
        alt: "Second Surface — an atmospheric monochrome canvas composition with a subtle sense of depth.",
    },

    links: {
        live: "https://second-surface.vercel.app",
            
    },

    presentation: {
        mode: "product",
        variant: "interface",
        emphasis: "interface",
        density: "comfortable",
    },

    motion: {
        entrance: "productReveal",
        media: "mediaReveal",
        hover: "mediaScale",
        scroll: "softDepth",
    },

    status: "published",
    order: 9,
    featured: true,

    content: {
        context: false,
        approach: false,
        design: false,
        engineering: false,
        motion: true,
        responsive: false,
        showcase: false,
        reflection: false,
    },

    story: {
        context: {
            statement: "",
            body: [],
        },

        approach: [],

        design: {
            statement: "",
            body: "",
        },

        engineering: [],

        motion: {
            statement: "A quiet exchange of light and distance.",

            body:
                "Subtle movement, layered depth, and carefully timed transitions create a sense of presence without revealing everything at once. Light and distance shape the experience, inviting visitors to explore what lies beyond the surface.",
        },

        responsive: {
            desktop: "",
            tablet: "",
            mobile: "",
        },

        showcase: [],

        reflection: {
            statement: "",
            worked: [],
            improve: "",
        },
    },
}

];