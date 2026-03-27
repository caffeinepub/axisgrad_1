import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Download, FileText, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DocumentType, useAddDocument } from "../hooks/useQueries";

function generateSOP(
  program: string,
  university: string,
  background: string,
): string {
  return `Statement of Purpose

Dear Admissions Committee,

I am writing to express my sincere interest in the ${program || "Master's program"} at ${university || "your esteemed institution"}. With a strong academic foundation and a clear vision for my future, I believe this program perfectly aligns with my goals.

${background ? `My academic journey: ${background}` : "Throughout my academic journey, I have developed a deep passion for my field of study, consistently achieving strong results and engaging in meaningful research and extracurricular activities."}

The ${university || "university's"} reputation for academic excellence, combined with its cutting-edge research facilities and distinguished faculty, makes it my ideal destination. The curriculum's emphasis on both theoretical knowledge and practical application resonates strongly with my learning philosophy.

During my undergraduate studies, I demonstrated strong analytical skills and the ability to work effectively in diverse teams. I participated in several projects that honed my problem-solving abilities and gave me valuable industry exposure.

I am committed to contributing to the ${university || "university's"} vibrant academic community through active participation in seminars, research initiatives, and student organizations. I am confident that my background, combined with my passion and dedication, will allow me to make meaningful contributions both during and after my studies.

Upon completion of the program, I aim to leverage the knowledge and skills gained to pursue a successful career in my chosen field, while making a positive impact in my industry and community.

Thank you for considering my application. I look forward to the opportunity to contribute to and learn from the distinguished community at ${university || "your institution"}.

Sincerely,
[Your Name]`;
}

function generateLOR(
  applicantName: string,
  program: string,
  style: string,
): string {
  const intro =
    style === "academic"
      ? `It is with great enthusiasm that I recommend ${applicantName || "the applicant"} for the ${program || "program"} at your institution.`
      : `I am pleased to provide this strong letter of recommendation for ${applicantName || "the applicant"} in support of their application to the ${program || "program"}.`;
  return `Letter of Recommendation

To the Admissions Committee,

${intro}

I have had the privilege of knowing ${applicantName || "this student"} for the past two years in my capacity as their academic supervisor. Throughout this time, I have been consistently impressed by their intellectual curiosity, work ethic, and leadership capabilities.

${applicantName || "The applicant"} demonstrated exceptional performance in my advanced coursework, consistently ranking in the top 10% of the class. Their ability to grasp complex concepts and apply them creatively to real-world problems is truly commendable.

Beyond academics, ${applicantName || "they"} showed remarkable initiative by leading a team project that received recognition at our departmental level. Their collaborative approach and clear communication skills make them an outstanding candidate.

I am confident that ${applicantName || "this applicant"} will excel in the ${program || "program"} and contribute significantly to your institution's academic environment. I recommend them without reservation.

Please feel free to contact me if you require any additional information.

Sincerely,
[Professor's Name]
[Institution]
[Contact Information]`;
}

export default function DocumentGenerator() {
  const [sopProgram, setSopProgram] = useState("");
  const [sopUniversity, setSopUniversity] = useState("");
  const [sopBackground, setSopBackground] = useState("");
  const [sopOutput, setSopOutput] = useState("");
  const [sopLoading, setSopLoading] = useState(false);

  const [lorName, setLorName] = useState("");
  const [lorProgram, setLorProgram] = useState("");
  const [lorStyle, setLorStyle] = useState("professional");
  const [lorOutput, setLorOutput] = useState("");
  const [lorLoading, setLorLoading] = useState(false);

  const addDocument = useAddDocument();

  const handleGenerateSOP = async () => {
    setSopLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const content = generateSOP(sopProgram, sopUniversity, sopBackground);
    setSopOutput(content);
    setSopLoading(false);
    addDocument.mutate({
      title: `SOP - ${sopProgram}`,
      docType: DocumentType.sop,
      content,
    });
    toast.success("SOP generated and saved!");
  };

  const handleGenerateLOR = async () => {
    setLorLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const content = generateLOR(lorName, lorProgram, lorStyle);
    setLorOutput(content);
    setLorLoading(false);
    addDocument.mutate({
      title: `LOR - ${lorName}`,
      docType: DocumentType.lor,
      content,
    });
    toast.success("LOR generated and saved!");
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <section
      id="documents"
      className="py-20 px-4 sm:px-6"
      style={{ background: "oklch(0.10 0.028 240)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
            AI Document{" "}
            <span style={{ color: "oklch(0.82 0.14 190)" }}>Generator</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Generate professional SOPs and LORs in seconds with AI.
          </p>
        </div>

        <div
          className="rounded-2xl border overflow-hidden"
          style={{
            background: "oklch(0.12 0.032 240)",
            borderColor: "oklch(0.82 0.14 190 / 0.2)",
          }}
        >
          <Tabs defaultValue="sop" className="w-full">
            <TabsList
              className="w-full rounded-none border-b h-12"
              style={{
                background: "oklch(0.13 0.032 240)",
                borderColor: "oklch(0.22 0.04 240)",
              }}
              data-ocid="documents.tab"
            >
              <TabsTrigger
                value="sop"
                className="flex-1 gap-2"
                data-ocid="documents.sop.tab"
              >
                <FileText size={15} /> Statement of Purpose
              </TabsTrigger>
              <TabsTrigger
                value="lor"
                className="flex-1 gap-2"
                data-ocid="documents.lor.tab"
              >
                <FileText size={15} /> Letter of Recommendation
              </TabsTrigger>
            </TabsList>

            <TabsContent value="sop" className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-sm text-muted-foreground">
                    Program Name
                  </Label>
                  <Input
                    value={sopProgram}
                    onChange={(e) => setSopProgram(e.target.value)}
                    placeholder="e.g. MSc Management"
                    className="bg-input"
                    data-ocid="documents.sop_program.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm text-muted-foreground">
                    Target University
                  </Label>
                  <Input
                    value={sopUniversity}
                    onChange={(e) => setSopUniversity(e.target.value)}
                    placeholder="e.g. University of Manchester"
                    className="bg-input"
                    data-ocid="documents.sop_university.input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm text-muted-foreground">
                  Your Background (optional)
                </Label>
                <Textarea
                  value={sopBackground}
                  onChange={(e) => setSopBackground(e.target.value)}
                  placeholder="Briefly describe your academic background, work experience, and goals..."
                  rows={3}
                  className="bg-input resize-none"
                  data-ocid="documents.sop_background.textarea"
                />
              </div>
              <Button
                onClick={handleGenerateSOP}
                disabled={sopLoading}
                className="w-full rounded-xl font-semibold"
                style={{
                  background: "oklch(0.82 0.14 190)",
                  color: "oklch(0.10 0.028 240)",
                }}
                data-ocid="documents.generate_sop.button"
              >
                {sopLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating
                    SOP...
                  </>
                ) : (
                  "Generate SOP"
                )}
              </Button>

              {sopOutput && (
                <div
                  className="space-y-2 animate-fade-in"
                  data-ocid="documents.sop.success_state"
                >
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">
                      Generated SOP
                    </Label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(sopOutput)}
                        className="text-xs flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                        data-ocid="documents.sop_copy.button"
                      >
                        <Copy size={12} /> Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const blob = new Blob([sopOutput], {
                            type: "text/plain",
                          });
                          const a = document.createElement("a");
                          a.href = URL.createObjectURL(blob);
                          a.download = "SOP.txt";
                          a.click();
                        }}
                        className="text-xs flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                        data-ocid="documents.sop_download.button"
                      >
                        <Download size={12} /> Download
                      </button>
                    </div>
                  </div>
                  <Textarea
                    value={sopOutput}
                    onChange={(e) => setSopOutput(e.target.value)}
                    rows={12}
                    className="bg-input font-mono text-xs leading-relaxed resize-none"
                    data-ocid="documents.sop_output.textarea"
                  />
                </div>
              )}
            </TabsContent>

            <TabsContent value="lor" className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-sm text-muted-foreground">
                    Applicant Name
                  </Label>
                  <Input
                    value={lorName}
                    onChange={(e) => setLorName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="bg-input"
                    data-ocid="documents.lor_name.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm text-muted-foreground">
                    Program Applied For
                  </Label>
                  <Input
                    value={lorProgram}
                    onChange={(e) => setLorProgram(e.target.value)}
                    placeholder="e.g. MBA Finance"
                    className="bg-input"
                    data-ocid="documents.lor_program.input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm text-muted-foreground">
                  LOR Style
                </Label>
                <div className="flex gap-2">
                  {["professional", "academic", "industry"].map((style) => (
                    <button
                      type="button"
                      key={style}
                      onClick={() => setLorStyle(style)}
                      className="px-4 py-1.5 rounded-lg text-sm capitalize transition-all"
                      style={{
                        background:
                          lorStyle === style
                            ? "oklch(0.82 0.14 190 / 0.15)"
                            : "oklch(0.16 0.035 240)",
                        border: `1px solid ${lorStyle === style ? "oklch(0.82 0.14 190 / 0.5)" : "oklch(0.22 0.04 240)"}`,
                        color:
                          lorStyle === style
                            ? "oklch(0.82 0.14 190)"
                            : "oklch(0.73 0.03 240)",
                      }}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
              <Button
                onClick={handleGenerateLOR}
                disabled={lorLoading}
                className="w-full rounded-xl font-semibold"
                style={{
                  background: "oklch(0.82 0.14 190)",
                  color: "oklch(0.10 0.028 240)",
                }}
                data-ocid="documents.generate_lor.button"
              >
                {lorLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating
                    LOR...
                  </>
                ) : (
                  "Generate LOR"
                )}
              </Button>

              {lorOutput && (
                <div
                  className="space-y-2 animate-fade-in"
                  data-ocid="documents.lor.success_state"
                >
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">
                      Generated LOR
                    </Label>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(lorOutput)}
                      className="text-xs flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                      data-ocid="documents.lor_copy.button"
                    >
                      <Copy size={12} /> Copy
                    </button>
                  </div>
                  <Textarea
                    value={lorOutput}
                    onChange={(e) => setLorOutput(e.target.value)}
                    rows={12}
                    className="bg-input font-mono text-xs leading-relaxed resize-none"
                    data-ocid="documents.lor_output.textarea"
                  />
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
