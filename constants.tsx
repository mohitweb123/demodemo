
import React from 'react';
import { LetterType, LetterData } from './types';

export const getLetterContent = (type: LetterType, data: LetterData) => {
  switch (type) {
    case LetterType.INTERNSHIP:
      return (
        <div className="space-y-4">
          <p>Dear {data.employeeName},</p>
          <p>We are pleased to offer you an internship at <strong>Branding Height</strong> in the <strong>{data.department}</strong> department. This internship is scheduled to begin on <strong>{data.startDate}</strong> and conclude on <strong>{data.endDate || 'TBD'}</strong>.</p>
          <p>During this period, you will be designated as a <strong>{data.designation}</strong>. You will report to <strong>{data.reportingManager}</strong>. Your stipend for this internship will be <strong>{data.stipendPackage}</strong>.</p>
          <p>Your responsibilities will include assisting with ongoing projects, participating in team meetings, and completing assigned tasks within the specified timelines. We believe this experience will provide you with valuable industry exposure.</p>
          <p>Please sign and return a duplicate copy of this letter as a token of your acceptance.</p>
          <p>We look forward to having you on our team.</p>
        </div>
      );

    case LetterType.JOINING:
      return (
        <div className="space-y-4">
          <p>Dear {data.employeeName},</p>
          <p>Welcome to <strong>Branding Height</strong>! We are delighted to confirm your appointment for the position of <strong>{data.designation}</strong> starting from <strong>{data.startDate}</strong>.</p>
          <p>Your joining formalities will be completed on your first day at our <strong>{data.location}</strong> office. You are requested to report to <strong>{data.reportingManager}</strong> at 9:30 AM.</p>
          <p>Please bring the necessary documents for verification, including your academic certificates, ID proofs, and previous employment records (if applicable).</p>
          <p>We are confident that your contribution will be instrumental in the growth of our organization. We wish you a long and successful career with us.</p>
        </div>
      );

    case LetterType.OFFER_IT:
      return (
        <div className="space-y-4">
          <p>Dear {data.employeeName},</p>
          <p>With reference to your application and technical evaluation, we are pleased to offer you the position of <strong>{data.designation}</strong> within our Technology Division at <strong>Branding Height</strong>.</p>
          <p>In this role, you will be responsible for contributing to our digital infrastructure, participating in full-stack development cycles, and ensuring the scalability of our internal platforms. Your technical expertise is vital to our roadmap for the coming year.</p>
          <p>Your total annual compensation (CTC) will be <strong>{data.stipendPackage}</strong>, which includes performance-based tech bonuses and professional development allowances. Your expected date of joining is <strong>{data.startDate}</strong>.</p>
          <p>We operate in an agile environment where innovation is celebrated. We are excited to see the impact you will make on our codebase and digital products.</p>
          <p>Please confirm your acceptance of this offer within 48 hours.</p>
        </div>
      );

    case LetterType.OFFER_SALES:
      return (
        <div className="space-y-4">
          <p>Dear {data.employeeName},</p>
          <p>Following our recent discussions regarding the growth of our market presence, we are thrilled to offer you the position of <strong>{data.designation}</strong> in the Sales & Business Development department at <strong>Branding Height</strong>.</p>
          <p>As a key member of our revenue team, your primary focus will be on identifying new market opportunities, managing client relationships, and driving our brand's expansion. Your ability to communicate value and build lasting partnerships will be central to your success.</p>
          <p>Your compensation package consists of a fixed annual salary of <strong>{data.stipendPackage}</strong> plus an attractive uncapped incentive structure based on target achievement. You will report to <strong>{data.reportingManager}</strong> starting <strong>{data.startDate}</strong>.</p>
          <p>We are building a world-class sales organization and believe your drive and results-oriented approach align perfectly with our culture.</p>
          <p>We look forward to achieving new milestones together.</p>
        </div>
      );

    case LetterType.EXPERIENCE:
      return (
        <div className="space-y-4">
          <p className="text-center font-bold text-xl underline mb-6">TO WHOMSOEVER IT MAY CONCERN</p>
          <p>This is to certify that <strong>{data.employeeName}</strong> was employed with <strong>Branding Height</strong> as a <strong>{data.designation}</strong> from <strong>{data.startDate}</strong> to <strong>{data.endDate}</strong>.</p>
          <p>During the tenure of employment, we found {data.employeeName} to be diligent, hardworking, and sincere. Their performance was consistently commendable, and they demonstrated a high level of professionalism in all assigned tasks.</p>
          <p>They are leaving the organization on their own accord for better career prospects. We have no objection to their seeking employment elsewhere.</p>
          <p>We wish <strong>{data.employeeName}</strong> all the very best for their future endeavors.</p>
        </div>
      );

    default:
      return null;
  }
};
