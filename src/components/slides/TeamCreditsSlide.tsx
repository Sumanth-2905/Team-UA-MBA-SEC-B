import { User, Monitor, FileText, BarChart3, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function TeamCreditsSlide() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 pt-8 pb-8">
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Team: Unexpected Allies
          </h1>
          <p className="text-xl text-gray-600">
            Collaborative effort in AI-powered strategic planning research
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-white shadow-xl border-t-4 border-blue-500">
            <CardHeader className="text-center pb-4">
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Monitor className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-blue-900">
                Sumanth
              </CardTitle>
              <div className="text-sm text-gray-500 font-mono">AP24322130096</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Presenter & Presentation Maker</h4>
                <div className="space-y-2 text-sm text-blue-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span>Built the website-style presentation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span>Delivers the entire presentation as sole speaker</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span>Ensures perfect storyline, design, and timing</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-xl border-t-4 border-green-500">
            <CardHeader className="text-center pb-4">
              <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FileText className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-xl text-green-900">
                Ramya
              </CardTitle>
              <div className="text-sm text-gray-500 font-mono">AP24322130079</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Content Structuring</h4>
                <div className="space-y-2 text-sm text-green-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Organized research into section-wise bullet points</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Ensured content is short, crisp, and slide-ready</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Implemented single-section display while scrolling</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-xl border-t-4 border-purple-500">
            <CardHeader className="text-center pb-4">
              <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl text-purple-900">
                Jaswanth Sai
              </CardTitle>
              <div className="text-sm text-gray-500 font-mono">AP24322130102</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Data & Evidence Support</h4>
                <div className="space-y-2 text-sm text-purple-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-purple-600" />
                    <span>Extracted key numbers, statistics, and charts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-purple-600" />
                    <span>Summarized data into easy-to-quote points</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-purple-600" />
                    <span>Provided structured visuals strengthening arguments</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-xl border-t-4 border-orange-500">
            <CardHeader className="text-center pb-4">
              <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <User className="h-8 w-8 text-orange-600" />
              </div>
              <CardTitle className="text-xl text-orange-900">
                Sowmya Ch.
              </CardTitle>
              <div className="text-sm text-gray-500 font-mono">AP24322130101</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">Reviewer & Q&A Prep</h4>
                <div className="space-y-2 text-sm text-orange-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-orange-600" />
                    <span>Reviewed flow and clarity of content</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-orange-600" />
                    <span>Edited and improved wording for better impact</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-orange-600" />
                    <span>Prepared comprehensive Q&A for presentation</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Collaborative Workflow
          </h3>
          
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="space-y-3">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <FileText className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-800">Content Structure</h4>
              <p className="text-sm text-gray-600">Ramya organizes research into slide-ready sections</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-800">Data Integration</h4>
              <p className="text-sm text-gray-600">Jaswanth provides key statistics and visual evidence</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-orange-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <User className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-800">Quality Review</h4>
              <p className="text-sm text-gray-600">Sowmya reviews and prepares Q&A support</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <Monitor className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-800">Final Delivery</h4>
              <p className="text-sm text-gray-600">Sumanth creates and presents the final website-style presentation</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl p-6 inline-block">
            <h3 className="text-xl font-bold mb-2">Thank You</h3>
            <p className="text-sm opacity-90">
              Transforming AI strategy research into an engaging presentation experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}