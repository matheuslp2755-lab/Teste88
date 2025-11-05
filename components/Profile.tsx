
import React from 'react';
import type { User } from '../types';
import { MailIcon, CameraIcon } from './icons';

interface ProfileProps {
  user: User;
  onLogout: () => void;
}

const PostCard: React.FC<{ imageUrl: string; caption: string; time: string }> = ({ imageUrl, caption, time }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <img src={imageUrl} alt="Post content" className="w-full h-64 object-cover" />
        <div className="p-4">
            <p className="text-gray-800">{caption}</p>
            <p className="text-xs text-gray-500 mt-2">{time}</p>
        </div>
    </div>
);

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="min-h-screen bg-slate-50">
        <header className="bg-white shadow">
            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center space-x-5">
                    <div className="relative">
                        <img className="h-24 w-24 rounded-full ring-4 ring-white" src={`https://i.pravatar.cc/150?u=${user.id}`} alt="User avatar" />
                        <span className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1.5 border-2 border-white">
                           <CameraIcon className="h-4 w-4 text-white" />
                        </span>
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                        <div className="flex items-center mt-1 text-sm text-gray-500">
                            <MailIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                            {user.email}
                        </div>
                    </div>
                </div>
            </div>
        </header>

        <main className="py-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                 <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Posts</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <PostCard
                        imageUrl="https://picsum.photos/seed/post1/400/300"
                        caption="Exploring the beautiful mountains today. What a view! 🏔️ #nature #adventure"
                        time="2 hours ago"
                    />
                    <PostCard
                        imageUrl="https://picsum.photos/seed/post2/400/300"
                        caption="Tried a new recipe for brunch. Absolutely delicious! 🥞🍓 #foodie #brunch"
                        time="1 day ago"
                    />
                    <PostCard
                        imageUrl="https://picsum.photos/seed/post3/400/300"
                        caption="City lights from my window. Love the urban jungle. 🌃 #citylife #night"
                        time="3 days ago"
                    />
                </div>
            </div>
        </main>
    </div>
  );
};

export default Profile;
