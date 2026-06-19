import { useParams, Link } from 'react-router';
import { Clock, Calendar, Users, Share2, BookOpen } from 'lucide-react';
import { getStoryById, getRelatedStories } from '@/data/stories';
import Timeline from '@/components/Timeline';
import StoryCard from '@/components/StoryCard';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function StoryDetail() {
  const { id } = useParams<{ id: string }>();
  const story = getStoryById(id || '');

  if (!story) {
    return (
      <div className="pt-32 min-h-screen text-center">
        <BookOpen className="w-16 h-16 text-[#d4a550]/30 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-[#f0e6d0] mb-2">القصة غير موجودة</h2>
        <Link to="/stories" className="text-[#d4a550] hover:underline">
          العودة للقصص
        </Link>
      </div>
    );
  }

  const relatedStories = getRelatedStories(story.id);

  return (
    <div className="min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={story.image}
          alt={story.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a06] via-[#0d0a06]/50 to-transparent" />
        
        {/* Breadcrumb */}
        <div className="absolute top-20 right-0 left-0 z-10">
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-[#a89a7a] hover:text-[#d4a550] transition-colors">الرئيسية</Link>
              <span className="text-[#8a7a60]">/</span>
              <Link to="/stories" className="text-[#a89a7a] hover:text-[#d4a550] transition-colors">القصص</Link>
              <span className="text-[#8a7a60]">/</span>
              <Link to={`/category/${story.categorySlug}`} className="text-[#a89a7a] hover:text-[#d4a550] transition-colors">
                {story.category}
              </Link>
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 right-0 left-0 z-10 pb-8">
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-[#d4a550] text-[#1a1510] text-xs font-bold rounded-lg">
                {story.category}
              </span>
              <span className="px-3 py-1 bg-white/10 text-[#f0e6d0] text-xs rounded-lg border border-white/10">
                {story.era}
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-[#f0e6d0] leading-tight mb-3">
              {story.title}
            </h1>
            <p className="text-lg text-[#c4b99a] max-w-2xl">{story.subtitle}</p>
            
            <div className="flex flex-wrap items-center gap-5 mt-5">
              <span className="flex items-center gap-2 text-sm text-[#a89a7a]">
                <Clock className="w-4 h-4 text-[#d4a550]" />
                {story.readTime} دقائق قراءة
              </span>
              <span className="flex items-center gap-2 text-sm text-[#a89a7a]">
                <Calendar className="w-4 h-4 text-[#d4a550]" />
                {story.date}
              </span>
              <span className="flex items-center gap-2 text-sm text-[#a89a7a]">
                <Users className="w-4 h-4 text-[#d4a550]" />
                {story.figures.length} شخصية
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Story Text */}
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <div className="prose prose-invert max-w-none">
                {story.fullStory.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-[#c4b99a] leading-loose mb-5 text-base md:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Key Figures */}
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h3 className="text-xl font-bold text-[#f0e6d0] mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#d4a550]" />
                الشخصيات الرئيسية
              </h3>
              <div className="flex flex-wrap gap-3">
                {story.figures.map((figure, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-[#d4a550]/10 border border-[#d4a550]/20 text-[#d4a550] rounded-xl text-sm font-medium"
                  >
                    {figure}
                  </span>
                ))}
              </div>
            </div>

            {/* Share Section */}
            <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
              <h3 className="text-xl font-bold text-[#f0e6d0] mb-3">شارك هذه القصة</h3>
              <p className="text-[#a89a7a] text-sm mb-6">
                إذا أعجبتك القصة، شاركها مع أصدقائك
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <WhatsAppButton storyTitle={story.title} variant="inline" />
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: story.title,
                        text: story.excerpt,
                        url: window.location.href,
                      });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-[#f0e6d0] text-sm font-bold hover:bg-white/10 transition-all"
                >
                  <Share2 className="w-5 h-5" />
                  مشاركة أخرى
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Timeline */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#f0e6d0] mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#d4a550]" />
                الأحداث الرئيسية
              </h3>
              <Timeline events={story.keyEvents} />
            </div>

            {/* Related Stories */}
            {relatedStories.length > 0 && (
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-[#f0e6d0] mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#d4a550]" />
                  قصص ذات صلة
                </h3>
                <div className="space-y-2 divide-y divide-[#d4a550]/10">
                  {relatedStories.map((related) => (
                    <StoryCard key={related.id} story={related} variant="compact" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}