import { HiArrowRight, HiMapPin } from "react-icons/hi2";

export default function Hero() {
    return (
        <section
            id="home"
            className="
                relative
                flex
                min-h-screen
                items-center
                justify-center
                text-center
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    w-full
                    max-w-5xl
                    flex-col
                    items-center

                    px-8
                    md:px-16
                "
            >
                {/* ======================================================
                    Main Heading
                ====================================================== */}

                <h1
                    className="
                        max-w-4xl

                        text-5xl
                        md:text-7xl

                        font-normal
                        leading-tight

                        text-[var(--color-text)]
                    "
                    style={{
                        fontFamily: "var(--font-heading)",
                    }}
                >
                    Expert Care
                    <br />
                    for Healthy Skin
                </h1>

                {/* ======================================================
                    Supporting Text
                ====================================================== */}

                <p
                    className="
                        mt-6

                        max-w-2xl

                        text-lg
                        md:text-xl

                        leading-relaxed

                        text-[var(--color-text-secondary)]
                    "
                >
                    Medical dermatology, hair & scalp care, and cosmetic skin
                    treatments tailored to your individual needs.
                </p>

                {/* ======================================================
                    Doctor
                ====================================================== */}

                <div className="mt-12">

                    <h2
                        className="
                            text-2xl
                            md:text-3xl

                            font-semibold

                            text-[var(--color-primary)]
                        "
                    >
                        Dr. Aishwarya Devaraj
                    </h2>

                    <p
                        className="
                            mt-3

                            text-base
                            md:text-lg

                            text-[var(--color-text-secondary)]
                        "
                    >
                        MBBS • MD Dermatology (Gold Medal)
                    </p>

                    <p
                        className="
                            mt-1

                            text-base
                            md:text-lg

                            text-[var(--color-text-secondary)]
                        "
                    >
                        FRGUHS
                    </p>

                </div>

                {/* ======================================================
                    Location
                ====================================================== */}

                <a
                    href="#location"
                    className="
                        group

                        mt-12

                        inline-flex
                        items-center
                        gap-3

                        rounded-full

                        border

                        px-7
                        py-3

                        text-sm
                        md:text-base

                        shadow-[var(--shadow-soft)]

                        transition-colors
                        duration-300
                    "
                    style={{
                        borderColor: "var(--color-primary)",
                        color: "var(--color-primary)",
                        background: "rgba(255,255,255,.45)",
                        backdropFilter: "blur(10px)",
                    }}
                >
                    <HiMapPin className="text-lg" />

                    Sector 23, Gurugram

                    <HiArrowRight
                        className="
                            opacity-0

                            transition-all
                            duration-300

                            group-hover:opacity-100
                            group-hover:translate-x-1
                        "
                    />
                </a>

                {/* ======================================================
                    Appointment Button
                ====================================================== */}

                <a
                    href="#contact"
                    className="
                        mt-10

                        inline-flex
                        items-center
                        justify-center

                        rounded-xl

                        px-10
                        py-4

                        text-lg
                        font-semibold

                        shadow-[var(--shadow-soft)]

                        transition-colors
                        duration-300
                    "
                    style={{
                        background: "var(--color-primary)",
                        color: "white",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                            "var(--color-primary-hover)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                            "var(--color-primary)";
                    }}
                >
                    Book an Appointment
                </a>

            </div>
        </section>
    );
}