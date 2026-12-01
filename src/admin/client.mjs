import { WORKSPACE_LANGUAGE_STORAGE_KEY, normalizeWorkspaceLanguage, selectWorkspaceLanguage } from './locale-policy.mjs';
import { WORKSPACE_NAVIGATION_MENUS } from './navigation-menus.mjs';
import { TEST_MODE_CLIENT_SOURCE } from './test-mode-client-source.mjs';
import { COUNTRY_CLIENT_SOURCE } from './country-presentation.mjs';
import { ADMIN_ICON_HTML } from './icons.mjs';
import { CHARTS_RUNTIME_ASSET } from './charts-runtime-url.mjs';
import { WORKSPACE_STATUS_COPY } from './extension-locales.mjs';
import { CUSTOMER_COLUMNS, DEFAULT_CUSTOMER_COLUMNS, CUSTOMER_OPTIONS, CUSTOMER_COPY, CUSTOMER_FILTERS } from './customer-workbench-data.mjs';

export const ADMIN_CLIENT = String.raw`(function workspaceClient() {
  'use strict';
  const commandSubpages = ${JSON.stringify(Object.entries(WORKSPACE_NAVIGATION_MENUS).flatMap(([tab,menu]) => menu.groups.flatMap(group => group.items.filter(item => item.href.startsWith('#'+tab+'?')).map(item => [tab,item.href,item.en,item.zh]))))};
  const ICONS = ${JSON.stringify(ADMIN_ICON_HTML)};
  const orderStatusCopy = ${JSON.stringify(WORKSPACE_STATUS_COPY)};
  const customerColumns = ${JSON.stringify(CUSTOMER_COLUMNS)};
  const defaultCustomerColumns = ${JSON.stringify(DEFAULT_CUSTOMER_COLUMNS)};
  const customerOptionValues = ${JSON.stringify(CUSTOMER_OPTIONS)};
  const customerCopy = ${JSON.stringify(CUSTOMER_COPY)};
  const customerFilterKeys = ${JSON.stringify(CUSTOMER_FILTERS)};
  const customerNavItems = ${JSON.stringify(WORKSPACE_NAVIGATION_MENUS.customers.groups.flatMap(group=>group.items))};
  const icon = (name) => Object.hasOwn(ICONS,name) ? ICONS[name] : ICONS['circle-help'];
  const boot = JSON.parse(document.getElementById('workspace-bootstrap').textContent);
  const normalizeWorkspaceLanguage = ${normalizeWorkspaceLanguage.toString()};
  const selectWorkspaceLanguage = ${selectWorkspaceLanguage.toString()};
  ${TEST_MODE_CLIENT_SOURCE}
  ${COUNTRY_CLIENT_SOURCE}
  const page = document.getElementById('workspace-page');
  const dialog = document.getElementById('record-dialog');
  const dialogContent = document.getElementById('dialog-content');
  const commandDialog = document.getElementById('command-dialog');
  const confirmationDialog = document.getElementById('confirmation-dialog');
  const en = {
    testMode:'Test mode',testModeHelp:'Use synthetic sample data. Changes stay local and reset when this page reloads.',testModeBusy:'Wait for the current operation to finish before switching mode.',testModeDemo:'DEMO',testModeBlocked:'This action is available in the live workspace. Switch off Test mode to continue.',testModeExport:'Sample data',exitTestMode:'Exit Test mode',
    allTaskRecords:'View all tasks',openInbox:'Open inbox',workspace: 'Company workspace', workspaceNav: 'WORKSPACE', management: 'MANAGEMENT', openWebsite: 'Open website', searchWorkspace: 'Search workspace', operationsPlatform: 'Operations platform', connecting: 'Connecting…', searchHint: 'Type to search records, or jump to a page.',
    'nav.overview': 'Overview', 'nav.customers': 'Customers', 'nav.pipeline': 'Pipeline', 'nav.tasks': 'Tasks', 'nav.inbox': 'Inbox', 'nav.activity': 'Activity', 'nav.audit': 'Audit log', 'nav.settings': 'Settings',
    'description.overview': 'A clear view of your customer relationships and daily operations.', 'description.customers': 'Build relationships. Keep every customer conversation connected.', 'description.pipeline': 'Move opportunities from qualification to a successful close.', 'description.tasks': 'Keep the next action clear, assigned and on schedule.', 'description.inbox': 'Manage website enquiries and technical requests in one place.', 'description.activity': 'The shared history of your customer conversations.', 'description.audit': 'A traceable record of workspace changes and access.', 'description.settings': 'Workspace identity, team access and security.',
    newCustomer: 'New customer', newOpportunity: 'New opportunity', newTask: 'New task', logActivity: 'Log activity', export: 'Export CSV', refresh: 'Refresh', edit: 'Edit', archive: 'Archive', restore: 'Restore', cancel: 'Cancel', save: 'Save changes', create: 'Create record', close: 'Close', viewAll: 'View all', details: 'Details', history: 'Activity history', search: 'Search', allStatuses: 'All statuses', allStages: 'All stages', allPriorities: 'All priorities', allTypes: 'All types', board: 'Board', table: 'Table', results: 'records', page: 'Page', of: 'of', previous: 'Previous page', next: 'Next page', loading: 'Loading your workspace…', retry: 'Try again', errorTitle: 'Unable to load this view', noResults: 'No matching records', noResultsDescription: 'Try a different search or clear your filters.', clearFilters: 'Clear filters', noCustomers: 'Start with your first customer', noCustomersDescription: 'Create a customer to connect opportunities, follow-ups and conversations.', noOpportunities: 'Your next opportunity starts here', noOpportunitiesDescription: 'Create an opportunity and track the work that moves it forward.', noTasks: 'A clear schedule starts with a task', noTasksDescription: 'Add a follow-up, assign an owner and set a due date.', noActivities: 'Your customer history, in one place', noActivitiesDescription: 'Log calls, meetings, emails and notes as your relationships develop.', noAudit: 'No audit entries', noAuditDescription: 'Workspace changes will appear here as your team works.', noIntake: 'Your inbox is clear', noIntakeDescription: 'New website submissions will appear here automatically.',
    name: 'Name', customerName: 'Company / customer name', contactName: 'Contact name', email: 'Email', phone: 'Phone', country: 'Country / region', industry: 'Industry', website: 'Website', status: 'Status', owner: 'Owner', notes: 'Internal notes', title: 'Title', customer: 'Customer', stage: 'Stage', amount: 'Value', currency: 'Currency', probability: 'Probability (%)', expectedClose: 'Expected close', dueDate: 'Due date', priority: 'Priority', description: 'Description', opportunity: 'Opportunity', type: 'Type', subject: 'Subject', body: 'Notes', occurredAt: 'Activity date', createdAt: 'Created', updatedAt: 'Updated', action: 'Action', actor: 'Team member', entity: 'Record', summary: 'Summary', reference: 'Reference', source: 'Source', noOwner: 'Unassigned', ownerLabel: 'Workspace owner', noCustomer: 'No linked customer', noOpportunity: 'No linked opportunity', none: '—', required: 'Required', chooseCustomer: 'Select a customer', optional: 'Optional', version: 'Version', archiveConfirm: 'Archive this record? It will be hidden from active views.', archiveDone: 'Record archived.', saved: 'Changes saved.', created: 'Record created.', restored: 'Record restored.', activityLogged: 'Activity logged.', markDone: 'Mark complete', reopen: 'Reopen task', overdue: 'Overdue', today: 'Today', viewRecord: 'View record', addOpportunity: 'Add opportunity', addTask: 'Add task', addNote: 'Log activity', noNotes: 'No internal notes yet.', noHistory: 'No activities logged for this record.', related: 'Related record', filters: 'Filters', lastSynced: 'Updated', readOnly: 'Your role has read-only access.', openOpportunities: 'Open opportunities', openTasks: 'Open tasks', overdueTasks: 'Overdue tasks', unreadIntake: 'New enquiries', customers: 'Customers', pipelineOverview: 'Pipeline overview', pipelineOverviewDescription: 'Opportunities across every stage', upcomingTasks: 'Upcoming tasks', upcomingTasksDescription: 'Next steps that need your attention', recentActivity: 'Recent activity', recentActivityDescription: 'The latest customer interactions', noUpcomingTasks: 'No upcoming tasks. You are up to date.', noRecentActivity: 'No customer activity yet.', currencyNote: 'Values are grouped by currency.', getStarted: 'Connect the next step', getStartedDescription: 'Capture a customer, create an opportunity, then schedule a follow-up.',
    'status.prospect': 'Prospect', 'status.active': 'Active', 'status.inactive': 'Inactive', 'status.qualification': 'Qualification', 'status.discovery': 'Discovery', 'status.proposal': 'Proposal', 'status.negotiation': 'Negotiation', 'status.won': 'Won', 'status.lost': 'Lost', 'status.open': 'Open', 'status.in_progress': 'In progress', 'status.done': 'Complete', 'status.low': 'Low', 'status.normal': 'Normal', 'status.high': 'High', 'status.urgent': 'Urgent', 'status.note': 'Note', 'status.call': 'Call', 'status.email': 'Email', 'status.meeting': 'Meeting', 'status.new': 'New', 'status.reviewing': 'Reviewing', 'status.replied': 'Replied', 'status.closed': 'Closed', 'status.spam': 'Spam', 'status.waiting_for_info': 'Waiting for info', 'status.quoted': 'Quoted', 'status.approved': 'Approved', 'status.rejected': 'Rejected', 'status.fulfilled': 'Fulfilled', 'status.archived': 'Archived',
    leads: 'Sales enquiries', rfqs: 'Quote requests', support: 'Technical support', downloads: 'Download requests', intakeNote: 'Incoming submissions from your GYUTRON website. Changes are recorded in the audit log.', internalNote: 'Internal note', message: 'Message', product: 'Product / interest', quantity: 'Quantity', saveIntake: 'Update request', viewLegacy: 'Original record view', workspaceIdentity: 'Workspace identity', workspaceIdentityDescription: 'This deployment keeps your company data in its own database and storage.', workspaceName: 'Workspace name', tenancy: 'Data isolation', tenancyValue: 'Dedicated deployment and database', timezone: 'Date display', timezoneValue: 'Your browser local time', accessRole: 'Current role', security: 'Security', securityDescription: 'Sessions, access controls and change history protect your workspace.', sessionUser: 'Signed in as', currentRole: 'Role', securityNote: 'Role permissions are enforced by the server. Audit entries are append-only. Signing out revokes the current session.', team: 'Team members', teamDescription: 'Manage who can access this workspace and what they can do.', addMember: 'Add member', fullName: 'Full name', role: 'Role', active: 'Active', inactive: 'Inactive', lastLogin: 'Last sign-in', never: 'Not yet', password: 'Initial password', passwordHelp: 'At least 12 characters. Share this password through a secure channel.', resetPassword: 'Reset password', newPassword: 'New password', passwordReset: 'Password updated. Existing sessions for this member are revoked.', roles: 'Role permissions', 'role.owner': 'Owner', 'role.manager': 'Manager', 'role.sales': 'Sales', 'role.viewer': 'Viewer', 'roleDescription.owner': 'Full workspace access, including team management.', 'roleDescription.manager': 'Manage customer work, export records and review audit history.', 'roleDescription.sales': 'Create and update customers, opportunities, tasks and enquiries.', 'roleDescription.viewer': 'View customer records and operations. No changes or exports.', teamOwnerOnly: 'Team access is managed by the workspace owner.', memberSaved: 'Team member updated.', memberCreated: 'Team member created.', teamEmpty: 'No additional team members yet.', settingsLanguage: 'Interface language', languageDescription: 'Choose the language used in this browser.', preferences: 'Preferences', archiveUnavailable: 'Only owners and managers can archive records.', noStageRecords: 'No opportunities', selectOwnerHelp: 'Use the workspace owner or an active team member ID.', searchPlaceholder: 'Search records…', linkedRecordHelp: 'Optional. Link this work to a customer or opportunity.', recordNotFound: 'Record not found.', notAvailable: 'Not available', searchNoResults: 'No matching records found.', quickNavigation: 'Jump to', searchResults: 'Search results', sessionExpired: 'Your session has expired. Sign in to continue.', signIn: 'Sign in', changedElsewhere: 'This record changed while you were editing. Close this window and reopen the record before saving.', workspaceReady: 'Workspace ready', displayLimited: 'This view shows the current page of records.', archivedRecords: 'Show archived', archivedHint: 'Archived records are read-only. Restore them to continue working.', restoreConfirm: 'Restore this record to active views?', passwordConfirm: 'Confirm password', passwordsMatch: 'Passwords must match.', teamActiveHelp: 'Disabling access revokes this member’s existing sessions.', dateHint: 'Dates and times are displayed in your browser time zone.', amountHelp: 'Enter an amount in the selected currency. Values are stored without floating-point rounding.', noCustomerSelected: 'Select a customer before creating an opportunity.',
  };
  const zh = {
    testMode:'演示模式',testModeHelp:'使用模拟数据，改动仅保留在本页，重新加载后重置。',testModeBusy:'请等待当前操作完成后再切换模式。',testModeDemo:'演示',testModeBlocked:'请先关闭演示模式，再在真实工作台使用此功能。',testModeExport:'模拟数据',exitTestMode:'退出演示模式',
    allTaskRecords:'查看全部任务',openInbox:'打开收件箱',workspace: '企业工作区', workspaceNav: '工作区', management: '管理', openWebsite: '打开品牌官网', searchWorkspace: '搜索工作区', operationsPlatform: '企业运营平台', connecting: '连接中…', searchHint: '搜索业务记录，或快速切换页面。',
    'nav.overview': '运营总览', 'nav.customers': '客户', 'nav.pipeline': '销售管道', 'nav.tasks': '任务', 'nav.inbox': '收件箱', 'nav.activity': '客户活动', 'nav.audit': '审计日志', 'nav.settings': '设置',
    'description.overview': '掌握客户关系、销售进展与每日运营。', 'description.customers': '连接客户、商机与每一次沟通。', 'description.pipeline': '从初步接触到成交，清晰推动每个机会。', 'description.tasks': '明确下一步行动、负责人和交付时间。', 'description.inbox': '统一处理官网询盘、报价与技术请求。', 'description.activity': '团队共享的客户沟通历史。', 'description.audit': '追溯工作区变更与访问记录。', 'description.settings': '管理工作区、团队权限与安全。',
    newCustomer: '新建客户', newOpportunity: '新建商机', newTask: '新建任务', logActivity: '记录活动', export: '导出 CSV', refresh: '刷新', edit: '编辑', archive: '归档', restore: '恢复', cancel: '取消', save: '保存更改', create: '创建记录', close: '关闭', viewAll: '查看全部', details: '详细信息', history: '活动历史', search: '搜索', allStatuses: '全部状态', allStages: '全部阶段', allPriorities: '全部优先级', allTypes: '全部类型', board: '看板', table: '列表', results: '条记录', page: '第', of: '/', previous: '上一页', next: '下一页', loading: '正在加载工作区…', retry: '重试', errorTitle: '暂时无法加载此页面', noResults: '没有匹配的记录', noResultsDescription: '尝试其他关键词，或清除筛选条件。', clearFilters: '清除筛选', noCustomers: '从第一个客户开始', noCustomersDescription: '创建客户，将商机、跟进任务和沟通连接起来。', noOpportunities: '下一个商机，从这里开始', noOpportunitiesDescription: '创建商机，持续跟进每个销售阶段。', noTasks: '创建任务，让下一步更清晰', noTasksDescription: '添加跟进事项、分配负责人并设置截止日期。', noActivities: '客户沟通，完整留存', noActivitiesDescription: '记录通话、会议、邮件与备注。', noAudit: '暂无审计记录', noAuditDescription: '团队对工作区的变更会记录在这里。', noIntake: '收件箱已清空', noIntakeDescription: '官网的新提交会自动出现在这里。',
    name: '姓名', customerName: '公司 / 客户名称', contactName: '联系人', email: '邮箱', phone: '电话', country: '国家 / 地区', industry: '行业', website: '网站', status: '状态', owner: '负责人', notes: '内部备注', title: '标题', customer: '客户', stage: '阶段', amount: '商机金额', currency: '币种', probability: '成交概率 (%)', expectedClose: '预计成交日期', dueDate: '截止日期', priority: '优先级', description: '描述', opportunity: '商机', type: '类型', subject: '主题', body: '内容', occurredAt: '活动时间', createdAt: '创建时间', updatedAt: '更新时间', action: '操作', actor: '团队成员', entity: '业务记录', summary: '摘要', reference: '编号', source: '来源', noOwner: '未分配', ownerLabel: '工作区所有者', noCustomer: '未关联客户', noOpportunity: '未关联商机', none: '—', required: '必填', chooseCustomer: '选择客户', optional: '可选', version: '版本', archiveConfirm: '归档此记录？归档后会从活动列表中隐藏。', archiveDone: '记录已归档。', saved: '更改已保存。', created: '记录已创建。', restored: '记录已恢复。', activityLogged: '活动已记录。', markDone: '标记完成', reopen: '重新打开任务', overdue: '逾期', today: '今天', viewRecord: '查看记录', addOpportunity: '添加商机', addTask: '添加任务', addNote: '记录活动', noNotes: '暂无内部备注。', noHistory: '此记录暂无客户活动。', related: '关联记录', filters: '筛选', lastSynced: '更新于', readOnly: '你的角色仅拥有查看权限。', openOpportunities: '进行中的商机', openTasks: '待办任务', overdueTasks: '逾期任务', unreadIntake: '新询盘', customers: '客户', pipelineOverview: '销售管道概览', pipelineOverviewDescription: '各阶段商机分布', upcomingTasks: '近期任务', upcomingTasksDescription: '需要关注的下一步行动', recentActivity: '最近活动', recentActivityDescription: '最新的客户互动', noUpcomingTasks: '暂无近期任务，工作安排已是最新。', noRecentActivity: '暂无客户活动。', currencyNote: '金额按币种分别汇总。', getStarted: '连接下一步行动', getStartedDescription: '创建客户、添加商机，然后安排跟进任务。',
    'status.prospect': '潜在客户', 'status.active': '合作中', 'status.inactive': '暂停', 'status.qualification': '线索确认', 'status.discovery': '需求调研', 'status.proposal': '方案报价', 'status.negotiation': '商务洽谈', 'status.won': '已成交', 'status.lost': '已流失', 'status.open': '待处理', 'status.in_progress': '进行中', 'status.done': '已完成', 'status.low': '低', 'status.normal': '普通', 'status.high': '高', 'status.urgent': '紧急', 'status.note': '备注', 'status.call': '电话', 'status.email': '邮件', 'status.meeting': '会议', 'status.new': '新提交', 'status.reviewing': '审核中', 'status.replied': '已回复', 'status.closed': '已关闭', 'status.spam': '垃圾信息', 'status.waiting_for_info': '待补充信息', 'status.quoted': '已报价', 'status.approved': '已批准', 'status.rejected': '已拒绝', 'status.fulfilled': '已处理', 'status.archived': '已归档',
    leads: '销售询盘', rfqs: '报价请求', support: '技术支持', downloads: '下载请求', intakeNote: '官网提交自动进入收件箱，处理变更会保存在审计日志中。', internalNote: '内部备注', message: '客户留言', product: '产品 / 意向', quantity: '数量', saveIntake: '更新请求', viewLegacy: '原始记录视图', workspaceIdentity: '工作区信息', workspaceIdentityDescription: '该企业使用独立部署、独立数据库与存储空间。', workspaceName: '工作区名称', tenancy: '数据隔离', tenancyValue: '独立部署与数据库', timezone: '日期显示', timezoneValue: '浏览器本地时间', accessRole: '当前角色', security: '安全', securityDescription: '通过会话、访问控制与变更历史保护工作区。', sessionUser: '登录用户', currentRole: '角色', securityNote: '角色权限由服务端强制执行。审计记录仅可追加。退出登录会撤销当前会话。', team: '团队成员', teamDescription: '管理工作区访问权限与团队职责。', addMember: '添加成员', fullName: '姓名', role: '角色', active: '已启用', inactive: '已停用', lastLogin: '上次登录', never: '尚未登录', password: '初始密码', passwordHelp: '至少 12 个字符。请通过安全渠道向成员提供密码。', resetPassword: '重置密码', newPassword: '新密码', passwordReset: '密码已更新，该成员的已有会话已撤销。', roles: '角色权限', 'role.owner': '所有者', 'role.manager': '经理', 'role.sales': '销售', 'role.viewer': '只读成员', 'roleDescription.owner': '完整工作区权限，包括团队管理。', 'roleDescription.manager': '管理客户业务、导出记录、查看审计历史。', 'roleDescription.sales': '创建和更新客户、商机、任务与询盘。', 'roleDescription.viewer': '查看业务记录与运营数据，不能修改或导出。', teamOwnerOnly: '团队访问权限由工作区所有者管理。', memberSaved: '团队成员已更新。', memberCreated: '团队成员已创建。', teamEmpty: '尚未添加其他团队成员。', settingsLanguage: '界面语言', languageDescription: '选择此浏览器使用的界面语言。', preferences: '偏好设置', archiveUnavailable: '仅所有者和经理可以归档记录。', noStageRecords: '暂无商机', selectOwnerHelp: '使用工作区所有者或有效团队成员 ID。', searchPlaceholder: '搜索记录…', linkedRecordHelp: '可选，将工作关联到客户或商机。', recordNotFound: '未找到记录。', notAvailable: '暂不可用', searchNoResults: '未找到匹配记录。', quickNavigation: '快速跳转', searchResults: '搜索结果', sessionExpired: '会话已过期，请重新登录。', signIn: '登录', changedElsewhere: '记录已被其他操作更新。请关闭并重新打开后再保存。', workspaceReady: '工作区已就绪', displayLimited: '当前视图展示此页记录。', archivedRecords: '查看已归档', archivedHint: '归档记录为只读，恢复后可继续编辑。', restoreConfirm: '将此记录恢复到活动列表？', passwordConfirm: '确认密码', passwordsMatch: '两次输入的密码不一致。', teamActiveHelp: '停用账号会立即撤销该成员已有会话。', dateHint: '日期和时间以浏览器本地时区显示。', amountHelp: '输入所选币种的金额，系统使用整数最小货币单位存储。', noCustomerSelected: '请先选择客户，再创建商机。',
  };
  Object.assign(en,{"maxChars":"Use at most {max} characters.","emailInvalid":"Enter a valid email address.","urlInvalid":"Enter an http or https website URL.","dateInvalid":"Enter a valid calendar date.","discountExceedsSubtotal":"The discount cannot exceed the subtotal.","passwordInvalid":"Use at least 12 characters and at most 256 UTF-8 bytes.","legacyEnglish":"English interface","auditCreated":"Created","auditUpdated":"Updated","auditArchived":"Archived","auditRestored":"Restored","auditExported":"Exported","auditConverted":"Converted to CRM","auditIssued":"Issued","auditRevisionCreated":"Revision created","auditAccepted":"Acceptance recorded","auditDeclined":"Decline recorded","auditPasswordReset":"Password reset","auditLoginSucceeded":"Signed in","auditLoginFailed":"Sign-in failed","auditBackupCreated":"Backup created","language":"Language","skipContent":"Skip to content","signOut":"Sign out","openNavigation":"Open navigation","navigationLabel":"Workspace navigation","brandCaption":"OPERATIONS WORKSPACE","orderIntake":"Order intake","orderIntakeDescription":"Review purchase and pro forma invoice requests submitted through the storefront.","openOrderIntake":"Open order intake","discardPrompt":"Discard your unsaved changes?","confirmAction":"Confirm action","confirm":"Confirm","discardChanges":"Discard changes","savingInProgress":"Saving is in progress. Please wait.","convertToCrm":"Convert to CRM","viewQuotations":"View quotations","createQuotation":"Create quotation","intakeLinked":"This enquiry is linked to your CRM.","accessType":"Access type","publicAccess":"Public","gatedAccess":"Gated","manualReview":"Manual review","customerBeforeOpportunity":"Create a customer before adding an opportunity.","currencyDecimals":"The selected currency does not support this number of decimal places.","convertDescription":"Create a customer, or link an existing customer. Repeated conversion will reuse the same records.","createNewCustomer":"Create a new customer","correctDecimals":"Use the correct decimal places for this currency.","amountTooLarge":"The amount exceeds the supported limit.","serialNumber":"Serial number","issueType":"Issue type","timeline":"Timeline","locale":"Locale","sourcePage":"Source page","utmSource":"Campaign source","utmMedium":"Campaign medium","utmCampaign":"Campaign","ipCountry":"Request country","unexpectedResponse":"Unexpected server response","requestFailed":"The request could not be completed.","validationFailed":"Please check the highlighted fields.","invalidField":"Please check this value.","actionForbidden":"Your role does not permit this action.","activeDependencies":"Complete or archive the active related tasks and opportunities first.","invalidRelation":"Select an active, valid related record.","relationMismatch":"The opportunity belongs to another customer.","invalidOwner":"Select an active team member.","rateLimited":"Too many requests. Please wait briefly and try again.","notFoundError":"The requested record could not be found.","archivedError":"Restore this record before editing it.","invalidRequest":"This request is invalid. Refresh the view and try again.","serviceUnavailable":"The service is temporarily unavailable. Please try again.","reauthFailed":"The administrator password is incorrect.","emailExists":"This email already has a team account.","exportLimit":"The selection is too large. Narrow the export with filters.","backupFailed":"The backup could not be verified. It has not been reported as successful.","backupCapacity":"The backup exceeds the available capacity. Contact the workspace owner.","immutableQuotation":"An issued quotation cannot be changed. Create a new revision.","incompleteQuotation":"Complete the supplier and recipient details before issuing.","snapshotIntegrity":"Quotation integrity verification failed. Contact the workspace owner.","invalidStatusTransition":"This status change is not available from the current state.","revisionLimit":"The quotation revision limit has been reached.","quotationConflict":"The quotation changed in another session. Reload it before continuing.","teamLimit":"The team member limit has been reached.","spamConversion":"Spam enquiries cannot be converted.","emptyUpdate":"Choose at least one field to change.","status.contact_sales":"Sales contact","status.general":"General","status.partner":"Partner","status.oem":"OEM","status.defect":"Defect","status.how_to":"How-to question","status.rma":"RMA","status.integration":"Integration","status.documentation":"Documentation","status.other":"Other","status.public":"Public","status.gated":"Gated","status.manual_review":"Manual review",'nav.quotes':'Quotations','description.quotes':'Precise commercial quotations, connected to your customers and opportunities.',activeRecords:'Show active records',system:'System status',systemDescription:'Deployment configuration and verified data protection.',database:'Database',privateFiles:'Private file storage',requestThrottle:'Request throttling',connected:'Configured',unavailable:'Unavailable',releaseVersion:'Release',schemaVersion:'Schema migration',businessTimeZone:'Operational time zone',backup:'Data backup',backupDescription:'Private database snapshots are stored separately from your live data.',backupStatus:'Verification',lastBackup:'Latest backup',backupRows:'Protected rows',retention:'Retention',retentionOk:'Policy satisfied',needsAttention:'Needs attention',backupNow:'Create verified backup',backupPassword:'Administrator password',backupReauth:'Confirm the deployment administrator password to create a verified private backup.',backupCreated:'Verified backup created.',ownerCredential:'Administrator credential',credentialStrong:'Strength policy satisfied',credentialWeak:'Update required',credentialWeakNote:'Update the deployment administrator password to a long, unique credential. Use named team accounts for daily work.',sessionDuration:'Maximum session',idleDuration:'Idle timeout',sessionExpires:'Current session expires',staffPasswordPolicy:'Team password minimum',hours:'hours',characters:'characters',notYetVerified:'Not yet verified',noBackup:'No recorded backup',verified:'Verified',stale:'Out of date',current:'Current',storageStatus:'Storage',backupRunning:'Creating and verifying backup…'});
  Object.assign(zh,{"maxChars":"最多输入 {max} 个字符。","emailInvalid":"请输入有效邮箱地址。","urlInvalid":"请输入有效的 http 或 https 网站地址。","dateInvalid":"请输入有效日期。","discountExceedsSubtotal":"折扣金额不能超过小计。","passwordInvalid":"至少 12 个字符，且不超过 256 个 UTF-8 字节。","legacyEnglish":"英文界面","auditCreated":"已创建","auditUpdated":"已更新","auditArchived":"已归档","auditRestored":"已恢复","auditExported":"已导出","auditConverted":"已转入 CRM","auditIssued":"已签发","auditRevisionCreated":"已创建修订","auditAccepted":"已记录接受","auditDeclined":"已记录拒绝","auditPasswordReset":"已重置密码","auditLoginSucceeded":"已登录","auditLoginFailed":"登录失败","auditBackupCreated":"已创建备份","language":"语言","skipContent":"跳转到主要内容","signOut":"退出登录","openNavigation":"打开导航","navigationLabel":"工作区导航","brandCaption":"企业运营工作台","orderIntake":"采购请求","orderIntakeDescription":"查看官网商店提交的采购与形式发票请求。","openOrderIntake":"打开采购请求","discardPrompt":"放弃尚未保存的更改？","confirmAction":"确认操作","confirm":"确认","discardChanges":"放弃更改","savingInProgress":"正在保存，请稍候。","convertToCrm":"转入 CRM","viewQuotations":"查看报价","createQuotation":"创建报价","intakeLinked":"此请求已关联至 CRM。","accessType":"访问级别","publicAccess":"公开","gatedAccess":"登记后下载","manualReview":"人工审核","customerBeforeOpportunity":"先创建客户，再添加关联商机。","currencyDecimals":"所选币种不支持该金额的小数位数。","convertDescription":"创建新客户，或关联已有客户。重复转换不会产生重复记录。","createNewCustomer":"创建新客户","correctDecimals":"请使用此币种支持的小数位数。","amountTooLarge":"金额超出系统支持的上限。","serialNumber":"序列号","issueType":"问题类型","timeline":"计划时间","locale":"语言","sourcePage":"来源页面","utmSource":"活动来源","utmMedium":"活动媒介","utmCampaign":"推广活动","ipCountry":"请求来源国家","unexpectedResponse":"服务器返回了意外响应","requestFailed":"暂时无法完成请求。","validationFailed":"请检查标出的字段。","invalidField":"请检查此输入值。","actionForbidden":"你的角色不允许执行此操作。","activeDependencies":"请先完成或归档仍在进行的关联任务与商机。","invalidRelation":"请选择有效且未归档的关联记录。","relationMismatch":"该商机属于其他客户。","invalidOwner":"请选择有效的团队成员。","rateLimited":"请求过于频繁，请稍候重试。","notFoundError":"未找到请求的记录。","archivedError":"请先恢复记录，再进行编辑。","invalidRequest":"请求无效，请刷新页面后重试。","serviceUnavailable":"服务暂时不可用，请稍后重试。","reauthFailed":"管理员密码不正确。","emailExists":"该邮箱已存在团队账号。","exportLimit":"导出范围过大，请增加筛选条件。","backupFailed":"备份未能通过验证，系统没有将其报告为成功。","backupCapacity":"备份超出当前可用容量，请联系工作区所有者。","immutableQuotation":"已签发的报价内容不能修改，请创建新修订。","incompleteQuotation":"请先填写完整的报价方与报价对象信息。","snapshotIntegrity":"报价完整性校验未通过，请联系工作区所有者。","invalidStatusTransition":"当前状态不允许此变更。","revisionLimit":"报价修订数量已达上限。","quotationConflict":"报价已在其他会话中更新，请重新加载后继续。","teamLimit":"团队成员数量已达上限。","spamConversion":"垃圾询盘不能转入 CRM。","emptyUpdate":"请至少选择一项需要修改的字段。","status.contact_sales":"销售咨询","status.general":"一般咨询","status.partner":"合作伙伴","status.oem":"OEM","status.defect":"故障","status.how_to":"使用方法","status.rma":"RMA","status.integration":"系统集成","status.documentation":"文档","status.other":"其他","status.public":"公开","status.gated":"登记后下载","status.manual_review":"人工审核",'nav.quotes':'报价单','description.quotes':'连接客户与商机，创建金额准确、版本清晰的商业报价。',activeRecords:'查看未归档',system:'系统状态',systemDescription:'查看部署配置与数据保护的实际状态。',database:'数据库',privateFiles:'私有文件存储',requestThrottle:'请求限流',connected:'已配置',unavailable:'不可用',releaseVersion:'版本',schemaVersion:'数据库迁移',businessTimeZone:'业务时区',backup:'数据备份',backupDescription:'私有数据库快照与在线数据独立保存。',backupStatus:'验证状态',lastBackup:'最近备份',backupRows:'已保护记录',retention:'保留策略',retentionOk:'符合策略',needsAttention:'需要关注',backupNow:'创建并验证备份',backupPassword:'管理员密码',backupReauth:'输入部署管理员密码，重新验证身份后创建私有备份。',backupCreated:'已创建并验证备份。',ownerCredential:'管理员口令',credentialStrong:'符合强度要求',credentialWeak:'需要更新',credentialWeakNote:'请将部署管理员密码更新为足够长且唯一的口令。日常操作建议使用具名团队账号。',sessionDuration:'会话最长有效期',idleDuration:'空闲超时',sessionExpires:'当前会话到期',staffPasswordPolicy:'团队密码最短长度',hours:'小时',characters:'字符',notYetVerified:'尚未验证',noBackup:'暂无备份记录',verified:'已验证',stale:'已过期',current:'有效',storageStatus:'存储状态',backupRunning:'正在创建并验证备份…'});
  Object.assign(en,{'status.draft':'Draft','status.issued':'Issued','status.accepted':'Accepted','status.declined':'Declined','status.archived':'Archived'});
  Object.assign(zh,{'status.draft':'草稿','status.issued':'已签发','status.accepted':'已接受','status.declined':'已拒绝','status.archived':'已归档'});
  Object.assign(en,{'nav.catalog':'Product management','description.catalog':'Browse and inspect the GYUTRON product catalog.'});
  Object.assign(zh,{'nav.catalog':'商品管理','description.catalog':'查找并预览 GYUTRON 商品目录。'});
  Object.assign(en,{auditPoolClaimed:'Claimed from the pool',auditPoolReturned:'Returned to the pool',auditCustomerCollection:'Customer list',auditCustomerUnavailable:'Customer record unavailable'});
  Object.assign(zh,{auditPoolClaimed:'已从公海领取',auditPoolReturned:'已退回公海',auditCustomerCollection:'客户列表',auditCustomerUnavailable:'客户档案不可用'});
  const SUPPORTED_LANGUAGES=['en','zh'];
  const localeData={core:{},quotes:{}};
  let localeModulePromise;
  async function loadAdditionalLocales(){if(!localeModulePromise)localeModulePromise=import('/admin/assets/locales.js').then((module)=>{localeData.core=module.CORE_EXTRA_LOCALES;localeData.quotes=module.QUOTE_EXTRA_LOCALES;localeData.errors=module.WORKBENCH_ERRORS||{};}).catch((error)=>{localeModulePromise=null;throw error;});return localeModulePromise;}
  let storedLang;
  const languageKey = ${JSON.stringify(WORKSPACE_LANGUAGE_STORAGE_KEY)};
  const queryLanguage = new URL(location.href).searchParams.get('lang');
  try {
    storedLang = localStorage.getItem(languageKey);
    if (SUPPORTED_LANGUAGES.includes(queryLanguage) && storedLang !== queryLanguage) localStorage.setItem(languageKey, queryLanguage);
  } catch (_) {}
  const state = { lang: selectWorkspaceLanguage({query:queryLanguage,stored:storedLang,initial:boot.lang}), tab: 'overview', params: new URLSearchParams(), principal: boot.principal || {}, csrf: boot.csrfToken || '', permissions: {}, customers: [], opportunities: [], members: [], assignees: [], pageData: null, pipelineMode: 'board', controller: null, loadId: 0, modal: null, timezone: 'Asia/Singapore' };
  const stages = ['qualification','discovery','proposal','negotiation','won','lost'];
  state.testMode=readWorkspaceTestMode(location.href);
  if(state.testMode)state.principal={id:'owner',name:'Demo workspace',role:'owner'};
  let demoPromise,activeWrites=0,modeSwitching=false,modeNavigating=false,workspaceInitializing=true;
  const modeAbort=new AbortController();
  async function ensureDemo(){if(!demoPromise)demoPromise=import('/admin/assets/demo.js').then(module=>module.createDemoWorkspace({language:()=>state.lang}));return demoPromise;}
  const workspaceTransport=createWorkspaceTransport({demo:state.testMode,loadDemo:ensureDemo,liveRequest:liveApi,onWrite:delta=>{activeWrites+=delta;},blocked:()=>modeNavigating});

  Object.assign(en,{completeTaskAction:'Complete task',reopenTaskAction:'Reopen task',completeTaskShort:'Complete',reopenTaskShort:'Reopen',pipelinePageScope:'Showing {loaded} of {total} matching opportunities · Page {page} of {pages}',pipelineStageScope:'Each stage shows loaded / matching total.',pipelinePageOnly:'Stage counts show this page only.',pipelineStageLoaded:'{loaded} loaded / {total} matching opportunities',pipelineStagePageOnly:'{loaded} opportunities on this page',pipelineNotOnPage:'No opportunities from this stage on this page.',mostRecentActivity:'Most recent activity first',resetView:'Reset view'});
  Object.assign(zh,{completeTaskAction:'完成任务',reopenTaskAction:'重新打开任务',completeTaskShort:'完成',reopenTaskShort:'重开',pipelinePageScope:'显示 {total} 条匹配商机中的 {loaded} 条 · 第 {page}/{pages} 页',pipelineStageScope:'各阶段显示已加载数 / 匹配总数。',pipelinePageOnly:'各阶段数量仅代表当前页。',pipelineStageLoaded:'已加载 {loaded} 条 / 共 {total} 条匹配商机',pipelineStagePageOnly:'当前页 {loaded} 条商机',pipelineNotOnPage:'此阶段商机未出现在当前页。',mostRecentActivity:'按活动发生时间从新到旧',resetView:'重置视图'});
  const schema = {
    customers: { title: 'newCustomer', empty: 'noCustomers', description: 'noCustomersDescription', resource: 'customers' },
    pipeline: { title: 'newOpportunity', empty: 'noOpportunities', description: 'noOpportunitiesDescription', resource: 'opportunities' },
    tasks: { title: 'newTask', empty: 'noTasks', description: 'noTasksDescription', resource: 'tasks' },
    activity: { title: 'logActivity', empty: 'noActivities', description: 'noActivitiesDescription', resource: 'activities' },
  };
  const intakeStatuses = { leads:['new','reviewing','replied','closed','spam'],rfqs:['new','reviewing','waiting_for_info','quoted','won','lost','spam'],support:['new','reviewing','replied','closed','spam'],downloads:['new','approved','rejected','fulfilled','spam'] };
  const labels = {public_id:'reference',name:'name',company:'customer',contact_name:'contactName',email:'email',phone:'phone',country:'country',industry:'industry',website:'website',status:'status',owner_id:'owner',customer_stage:'customerStage',purchase_intent:'customerIntent',annual_purchase_band:'customerAnnualPurchase',purchase_category:'customerPurchaseCategory',customer_source:'customerSource',pool_entered_at:'customerPoolEntered',notes:'notes',title:'title',customer_id:'customer',customer_name:'customer',stage:'stage',amount_minor:'amount',currency:'currency',probability:'probability',expected_close_date:'expectedClose',due_date:'dueDate',priority:'priority',description:'description',opportunity_id:'opportunity',type:'type',subject:'subject',body:'body',occurred_at:'occurredAt',created_at:'createdAt',updated_at:'updatedAt',actor_name:'actor',actor_id:'actor',action:'action',entity_type:'type',entity_id:'reference',summary:'summary',internal_note:'internalNote',message:'message',application_description:'description',product_interest:'product',product_category:'product',product_model:'product',requested_file:'product',quantity:'quantity',event_type:'action',event_id:'reference',source:'source',version:'version',serial_number:'serialNumber',issue_type:'issueType',timeline:'timeline',locale:'locale',access_type:'accessType',source_page:'sourcePage',utm_source:'utmSource',utm_medium:'utmMedium',utm_campaign:'utmCampaign',ip_country:'ipCountry'};
  const demoCopy={backupNow:['Create sample snapshot','创建演示快照'],backupCreated:['Sample snapshot created in Test mode.','已在演示模式创建模拟快照。'],passwordReset:['Password change simulated. No live credentials changed.','口令修改已模拟，真实凭据未改变。'],verified:['Simulated verification','模拟校验'],connected:['Demo ready','演示就绪'],retentionOk:['Sample retention policy','模拟保留策略'],current:['Sample current','演示有效']};
  const t = (key) => (state.testMode&&demoCopy[key]?demoCopy[key][state.lang==='zh'?1:0]:null) || localeData.core[state.lang]?.[key] || customerCopy[key]?.[state.lang==='zh'?1:0] || (state.lang==='zh'?zh[key]:en[key]) || en[key] || key;
  const customerChoices=(field)=>customerOptionValues[field].map(([key,en,zh])=>[key,state.lang==='zh'?zh:en]);
  const customerChoice=(field,value)=>customerChoices(field).find(([key])=>key===String(value))?.[1]||t('none');
  const localeCode=()=>({en:'en-GB',zh:'zh-CN'}[state.lang] || 'en-GB');
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const human = (value) => {const key='status.'+value,translated=t(key);return translated!==key?translated:Object.hasOwn(orderStatusCopy,value)?orderStatusCopy[value][state.lang==='zh'?1:0]:String(value||'').replace(/_/g,' ');};
  const attr = esc;
  const can = (permission) => state.permissions[permission] !== undefined ? Boolean(state.permissions[permission]) : permission === 'write' ? state.principal.role !== 'viewer' : ['owner','manager'].includes(state.principal.role);
  const isOwner = () => state.principal.role === 'owner';
  const initials = (value) => String(value || '').split(/[\s@._-]+/).filter(Boolean).slice(0,2).map((x)=>x[0]).join('').toUpperCase() || '—';
  const badge = (value,label) => '<span class="badge badge-' + attr(String(value || '').replace(/[^a-z_]/g,'')) + '">' + esc(label || human(value)) + '</span>';
  const date = (value, includeTime) => { if (!value) return t('none'); const parsed = new Date(String(value).length === 10 ? value + 'T12:00:00' : value); return Number.isNaN(parsed.valueOf()) ? esc(value) : new Intl.DateTimeFormat(localeCode(), { year:'numeric',month:'short',day:'numeric', ...(includeTime ? {hour:'2-digit',minute:'2-digit'} : {}) }).format(parsed); };
  const minorDigits = (currency) => { try { return new Intl.NumberFormat('en',{style:'currency',currency:currency || 'USD'}).resolvedOptions().maximumFractionDigits; } catch (_) { return 2; } };
  function minorInteger(value){if(typeof value==='number'&&!Number.isSafeInteger(value))throw new Error('Unsafe minor-unit number');const text=String(value ?? 0);if(!/^-?\d+$/.test(text))throw new Error('Invalid minor-unit integer');return BigInt(text);}
  const money = (value,currency) => {
    try{const amount=minorInteger(value);const digits=minorDigits(currency);const scale=10n**BigInt(digits);const negative=amount<0n;const absolute=negative?-amount:amount;const whole=absolute/scale;const fraction=(absolute%scale).toString().padStart(digits,'0');
      const formatter=new Intl.NumberFormat(state.lang==='en'?'en-US':localeCode(),{style:'currency',currency:currency || 'USD',minimumFractionDigits:digits,maximumFractionDigits:digits});
      return formatter.formatToParts(negative?(whole===0n?-0:-whole):whole).map((part)=>part.type==='fraction'?fraction:part.value).join('');
    }catch(_){return t('none');}
  };
  const owner = (id) => { if(id==='owner')return t('ownerLabel');const member=state.assignees.find((x)=>x.id === id) || state.members.find((x)=>x.id === id); return member ? member.name : (id === 'owner' ? t('ownerLabel') : id || t('noOwner')); };
  const actorName=(row)=>row.actor_id==='owner'?t('ownerLabel'):(row.actor_name || row.actor_id || '');
  const ownerChip = (id) => '<span class="owner-chip"><span aria-hidden="true">'+esc(id ? initials(owner(id)) : '—')+'</span><span>'+esc(owner(id))+'</span></span>';
  const recordId = (row) => row.public_id || row.id || row.event_id || '';
  const iconSearch = icon('search');
  const customerDisplayName=row=>row.name||row.company||row.primary_contact_name||row.contact_name||row.primary_contact_email||row.email||t('customer');
  const relatedCustomerName=row=>row.customer_name||state.customers.find(customer=>recordId(customer)===row.customer_id)?.name||t('none');
  const recordButton = (resource,row,label,extra) => {
    const caption=label||(resource==='customers'?customerDisplayName(row):row.name||row.title||row.subject||recordId(row));
    return '<button class="record-link '+(extra||'')+'" type="button" data-record="'+attr(resource)+'" data-id="'+attr(recordId(row))+'" title="'+attr(caption)+'">'+esc(caption)+'</button>';
  };
  function translateShell() {
    document.documentElement.lang = state.lang==='zh'?'zh-CN':state.lang;
    document.body.dataset.testMode=String(state.testMode);
    const modeButton=document.getElementById('workspace-test-mode');
    if(modeButton){modeButton.setAttribute('aria-checked',String(state.testMode));modeButton.setAttribute('aria-label',t('testMode'));modeButton.title=t('testModeHelp');modeButton.disabled=workspaceInitializing||modeSwitching;modeButton.querySelector('.test-mode-compact').textContent=state.lang==='zh'?'演示':'TEST';}

    document.querySelectorAll('[data-i18n]').forEach((el)=>{el.textContent=t(el.dataset.i18n);});
    const select = document.getElementById('workspace-language');
    Array.from(select.options).forEach((option)=>{ if (!SUPPORTED_LANGUAGES.includes(option.value)) option.remove(); });
    select.value=state.lang;
    document.getElementById('sidebar-name').textContent=state.principal.id==='owner'?t('ownerLabel'):state.principal.name || t('ownerLabel');
    document.getElementById('sidebar-role').textContent=t('role.'+(state.principal.role || 'owner'));
    document.getElementById('sidebar-initials').textContent=initials(state.principal.id==='owner'?t('ownerLabel'):state.principal.name || 'GY');
    document.querySelector('[data-nav="audit"]').hidden=!can('audit');
    document.querySelector('.skip-link').textContent=t('skipContent');document.getElementById('workspace-sidebar').setAttribute('aria-label',t('navigationLabel'));document.getElementById('mobile-nav-toggle').setAttribute('aria-label',t('openNavigation'));document.querySelector('.signout-button').setAttribute('aria-label',t(state.testMode?'exitTestMode':'signOut'));document.querySelector('.signout-button').title=t(state.testMode?'exitTestMode':'signOut');document.getElementById('workspace-language').setAttribute('aria-label',t('language'));document.querySelector('[data-close-command]').setAttribute('aria-label',t('close'));document.getElementById('command-input').setAttribute('aria-label',t('searchWorkspace'));document.getElementById('command-title').textContent=t('searchWorkspace');document.getElementById('command-input').placeholder=t('searchWorkspace');document.getElementById('command-trigger').setAttribute('aria-label',t('searchWorkspace'));
  }
  const serviceErrorKeys={UNAUTHENTICATED:'sessionExpired',FORBIDDEN:'actionForbidden',READ_ONLY:'readOnly',OWNER_ASSIGNMENT_FORBIDDEN:'actionForbidden',VALIDATION_ERROR:'validationFailed',VERSION_CONFLICT:'changedElsewhere',ACTIVE_DEPENDENCIES:'activeDependencies',RELATED_RECORDS:'invalidRelation',INVALID_RELATION:'invalidRelation',INVALID_CUSTOMER:'invalidRelation',INVALID_OPPORTUNITY:'invalidRelation',RELATION_MISMATCH:'relationMismatch',INVALID_OWNER:'invalidOwner',RATE_LIMITED:'rateLimited',NOT_FOUND:'notFoundError',ARCHIVED_RECORD:'archivedError',ARCHIVE_STATE_CONFLICT:'changedElsewhere',INVALID_BODY:'invalidRequest',INVALID_JSON:'invalidRequest',INVALID_FORM:'invalidRequest',INVALID_ORIGIN:'invalidRequest',INVALID_CSRF:'sessionExpired',INVALID_FILTER:'invalidRequest',INVALID_PAGINATION:'invalidRequest',INVALID_PATH:'invalidRequest',UNSUPPORTED_MEDIA_TYPE:'invalidRequest',PAYLOAD_TOO_LARGE:'invalidRequest',METHOD_NOT_ALLOWED:'actionForbidden',DATABASE_ERROR:'serviceUnavailable',DATABASE_UNAVAILABLE:'serviceUnavailable',STORAGE_UNAVAILABLE:'serviceUnavailable',SERVICE_UNAVAILABLE:'serviceUnavailable',REAUTHENTICATION_FAILED:'reauthFailed',EMAIL_EXISTS:'emailExists',EXPORT_LIMIT:'exportLimit',BACKUP_FAILED:'backupFailed',BACKUP_CAPACITY:'backupCapacity',BACKUP_BYTE_LIMIT:'backupCapacity',BACKUP_ROW_LIMIT:'backupCapacity',IMMUTABLE_QUOTATION:'immutableQuotation',INCOMPLETE_QUOTATION:'incompleteQuotation',CALCULATION_INTEGRITY:'snapshotIntegrity',SNAPSHOT_INTEGRITY:'snapshotIntegrity',STATUS_TRANSITION:'invalidStatusTransition',DRAFT_REVISION:'invalidStatusTransition',REVISION_LIMIT:'revisionLimit',QUOTATION_CONFLICT:'quotationConflict',TEAM_LIMIT:'teamLimit',SPAM_RECORD:'spamConversion',EMPTY_UPDATE:'emptyUpdate'};
  function localizedServiceMessage(code,message,status){if(status===401)return t('sessionExpired');if(code==='VERSION_CONFLICT')return t('changedElsewhere');if(state.lang==='en')return message || t('requestFailed');if(localeData.errors?.[code]?.[state.lang])return localeData.errors[code][state.lang];return t(serviceErrorKeys[code] || 'requestFailed');}
  function localizedFieldMessages(fields){
    if(!fields||state.lang==='en')return fields;
    return Object.fromEntries(Object.entries(fields).map(([key,message])=>{
      const text=String(message).toLowerCase();const max=String(message).match(/(?:at most\s+|of 1[–-])(\d+)/i);let localized;
      if(key==='version')localized=t('changedElsewhere');
      else if(text.includes('discount cannot exceed'))localized=t('discountExceedsSubtotal');
      else if(text.includes('exceeds the quotation amount limit'))localized=t('amountTooLarge');
      else if(text.includes('email address'))localized=t('emailInvalid');
      else if(text.includes('website url'))localized=t('urlInvalid');
      else if(text.includes('calendar date'))localized=t('dateInvalid');
      else if(text.includes('12 characters')&&text.includes('256'))localized=t('passwordInvalid');
      else if(text.includes('required'))localized=t('required');
      else if(max)localized=t('maxChars').replace('{max}',max[1]);
      else localized=t('invalidField');
      return [key,localized];
    }));
  }
  async function api(path, options) { return workspaceTransport(path, options || {}); }
  async function liveApi(path, options) {
    const settings=options || {};
    const response=await fetch('/admin/api/'+path,{credentials:'same-origin',...settings,signal:AbortSignal.any([modeAbort.signal,settings.signal].filter(Boolean)),headers:{'Accept':'application/json',...(settings.body?{'Content-Type':'application/json'}:{}),'X-CSRF-Token':state.csrf,...(settings.headers||{})},body:settings.body && typeof settings.body !== 'string' ? JSON.stringify(settings.body):settings.body});
    let result;
    try { result=await response.json(); } catch (_) { throw new Error(response.status === 401 ? t('sessionExpired') : t('unexpectedResponse')+' ('+response.status+').'); }
    if (!response.ok) { const code=result.error && result.error.code;const message=(result.error && (result.error.message || (typeof result.error==='string'?result.error:null))) || result.message;const error=new Error(localizedServiceMessage(code,message,response.status));error.status=response.status;error.code=code;error.fields=localizedFieldMessages(result.error && result.error.fields);throw error; }
    return result;
  }
  const unwrap=(result)=>result && result.data !== undefined ? result.data : result;
  let toastTimer;
  function toast(message,error) { const el=document.getElementById('workspace-toast'); clearTimeout(toastTimer); el.textContent=(state.testMode?t('testModeDemo')+' · ':'')+message; el.classList.toggle('toast-error',Boolean(error)); el.hidden=false; toastTimer=setTimeout(()=>{el.hidden=true;},6500); }
  function heading(title,description,actions) { return '<div class="page-heading"><div><p class="eyebrow">'+esc((state.tab==='settings'||state.tab==='audit'?t('management'):t('workspaceNav'))+(state.testMode?' · '+t('testModeDemo'):''))+'</p><h1>'+esc(title)+'</h1><p class="page-description">'+esc(description)+'</p></div><div class="heading-actions">'+(actions||'')+'</div></div>'; }
  const customerPageKind=()=>state.params.get('archived')==='true'?'archive':state.params.get('pool')==='true'?'pool':state.params.get('view')==='overview'?'overview':state.params.get('view')==='groups'?'groups':'list';
  const customerTitles={overview:'customerOverview',list:'customerList',pool:'customerPool',groups:'customerGroups',archive:'customerArchived'};
  function customerHeading(actions=''){
    const selected=customerPageKind();
    const nav='<nav class="customer-section-nav" aria-label="'+attr(t('nav.customers'))+'">'+customerNavItems.map((item,index)=>'<a href="'+attr(item.href)+'"'+(['overview','list','pool','groups','archive'][index]===selected?' aria-current="page"':'')+'>'+esc(state.lang==='zh'?item.zh:item.en)+'</a>').join('')+'</nav>';
    return heading(t(customerTitles[selected]),'',actions)+nav;
  }
  function customerFilterScope(){
    const params=new URLSearchParams(state.params);
    for(const key of [...customerFilterKeys,'page','view_id','record','record_type'])params.delete(key);
    return params;
  }
  function customerPagination(meta){
    const limit=String(meta.limit||25),sizes=[...new Set(['10','25','50','100',limit])].sort((a,b)=>Number(a)-Number(b));
    return '<div class="customer-pagination">'+pagination(meta)+'<label>'+esc(t('customerRowsPerPage'))+'<select data-filter="limit">'+sizes.map(size=>'<option value="'+attr(size)+'"'+(limit===size?' selected':'')+'>'+esc(size)+'</option>').join('')+'</select></label></div>';
  }
  const createButton=(tab,context)=>can('write') && schema[tab]?'<button class="button button-primary" type="button" data-create="'+attr(schema[tab].resource)+'"'+(context||'')+'>'+icon('plus')+esc(t(schema[tab].title))+'</button>':'';
  function emptyState(title,description,action) { return '<div class="empty-state"><h2>'+esc(t(title))+'</h2><p>'+esc(t(description))+'</p>'+(action||'')+'</div>'; }
  const viewLink=(tab,label)=>'<a class="text-link" href="#'+attr(tab)+'">'+esc(t(label||'viewAll'))+icon('arrow-right')+'</a>';
  function pagination(meta) {
    const count=Number(meta.total || 0); const current=Number(meta.page || state.params.get('page') || 1); const limit=Number(meta.limit || 25); const pages=Number(meta.pages || Math.max(1,Math.ceil(count/limit)));
    return '<div class="table-footer"><span>'+esc(count ? ((current-1)*limit+1)+'–'+Math.min(current*limit,count)+' / '+count+' '+t('results') : '0 '+t('results'))+'</span>'+(pages===1&&current===1?'':'<div class="pagination"><button type="button" data-page="'+(current-1)+'" aria-label="'+attr(t('previous'))+'"'+(current<=1?' disabled':'')+'>'+icon('chevron-left')+'</button><span>'+esc(t('page'))+' '+current+' '+esc(t('of'))+' '+pages+'</span><button type="button" data-page="'+(current+1)+'" aria-label="'+attr(t('next'))+'"'+(current>=pages?' disabled':'')+'>'+icon('chevron-right')+'</button></div>')+'</div>';
  }
  const extensionTabs=['catalog','analytics','sources','reports','automations','rules','agent','memory','models','security','backup','license','health','users'];
  const extensionControllers={};const extensionPromises={};
  let chartsRuntimePromise;
  async function loadChartsRuntime(){if(!chartsRuntimePromise)chartsRuntimePromise=import(${JSON.stringify(CHARTS_RUNTIME_ASSET)}).catch(error=>{chartsRuntimePromise=null;throw error;});return chartsRuntimePromise;}
  const extensionDeps=()=>({state,page,api,esc,t,icon,countryLabel,countryName,countryChoices,toast,navigate,workspaceHash,can,confirmAction,money,date,heading,pagination,showDialog,dialogHeader,dialog,showFormError,setFormBusy,openRecord,recordButton,localeData,loadPage,closeRecordDialog,reload:loadPage,openMemberForm,openPasswordForm,openBackupForm,loadChartsRuntime,customerHeading,customerFilterScope,loadCustomerCharts});
  const extensionFactories={
    analytics:'createAnalyticsController',
    catalog:'createCatalogController',
    operations:'createOperationsController',
    intelligence:'createIntelligenceController',
  };
  function ensureExtensionStyles(kind){
    if(!document.querySelector('link[data-'+kind+'-styles]')){
      const link=document.createElement('link');
      link.rel='stylesheet';
      link.href='/admin/assets/'+kind+'.css';
      link.setAttribute('data-'+kind+'-styles','true');
      document.head.appendChild(link);
    }
  }
  function loadCustomerCharts(){ensureExtensionStyles('analytics');return import('/admin/assets/analytics-charts.js');}
  async function getExtensionController(kind){
    if(extensionControllers[kind])return extensionControllers[kind];
    if(['analytics','catalog'].includes(kind))ensureExtensionStyles(kind);
    if(!extensionPromises[kind]){
      extensionPromises[kind]=import('/admin/assets/'+kind+'.js')
        .then(module=>extensionControllers[kind]=module[extensionFactories[kind]](extensionDeps()))
        .catch(error=>{delete extensionPromises[kind];throw error;});
    }
    return extensionPromises[kind];
  }
  let notificationsController;
  async function initializeNotifications(){try{const module=await import('/admin/assets/notifications.js');notificationsController=module.createNotificationsController(extensionDeps());await notificationsController.refresh();}catch(_){/* The notification module exposes its own recoverable service state. */}}
  let crmController,crmPromise;
  async function getCrmController(){if(crmController)return crmController;if(!crmPromise)crmPromise=import('/admin/assets/crm-experience.js').then(module=>crmController=module.createCrmExperienceController(extensionDeps())).catch(error=>{crmPromise=null;throw error;});return crmPromise;}
  let quotesController;
  let quotesModulePromise;
  let routeSequence=0;
  async function getQuotesController() {
    if(quotesController)return quotesController;
    if(!quotesModulePromise){
      if(!document.querySelector('link[data-quotes-styles]')){const link=document.createElement('link');link.rel='stylesheet';link.href='/admin/assets/quotes.css';link.dataset.quotesStyles='true';document.head.appendChild(link);}
      quotesModulePromise=import('/admin/assets/quotes.js').then((module)=>{quotesController=module.createQuotesController({state,page,api,esc,icon,toast,navigate,can,confirmAction,money,date,heading,pagination,showDialog,dialogHeader,dialog,showFormError,setFormBusy,openRecord,localeData,exportButton});return quotesController;}).catch((error)=>{quotesModulePromise=null;throw error;});
    }
    return quotesModulePromise;
  }
  function readWorkspaceHash(hash) {
    const raw=hash.slice(1),split=raw.indexOf('?');
    return {tab:(split<0?raw:raw.slice(0,split))||'overview',params:new URLSearchParams(split<0?'':raw.slice(split+1))};
  }
  function workspaceHash(tab,parameters) {
    const params=new URLSearchParams(parameters);
    const map=tab==='analytics'&&params.get('view')==='map';
    if(map&&!['drill','entity','import','bucket_from'].some(key=>params.has(key))){
      tab='overview';
      params.delete('view');
      const indicators=params.get('metrics');
      params.delete('metrics');
      if(indicators)params.set('indicators',indicators);
      if(state.tab==='overview')for(const key of ['work','metrics'])if(state.params.has(key))params.set(key,state.params.get(key));
    }
    return '#'+tab+(params.size?'?'+params:'');
  }
  async function route() {
    const request=++routeSequence;
    if(quotesController&&(quotesController.hasUnsavedChanges()||quotesController.isBusy())){const approved=await quotesController.canLeave();if(request!==routeSequence)return;if(!approved){history.replaceState(null,'',state.renderedHash || '#quotes');return;}quotesController.discardChanges();}
    for(const controller of Object.values(extensionControllers)){if(controller.hasUnsavedChanges?.()||controller.isBusy?.()){if(!await controller.canLeave()){history.replaceState(null,'',state.renderedHash||'#overview');return;}controller.discardChanges?.();}}
    if(crmController?.canLeave&&!await crmController.canLeave()){history.replaceState(null,'',state.renderedHash||'#overview');return;}
    if(dialog.open){if(dialog.dataset.busy==='true'){toast(busyMessage());history.replaceState(null,'',state.renderedHash||'#overview');return;}if(!await canDiscardDialog()){history.replaceState(null,'',state.renderedHash||'#overview');return;}dialog.dataset.routeClosing='true';dialog.close();state.modal=null;}
    if(request!==routeSequence)return;
    const previousTab=state.tab,previousParams=state.params;
    const requested=readWorkspaceHash(location.hash);
    const destination=requested.tab==='analytics'&&requested.params.get('view')==='map'?workspaceHash(requested.tab,requested.params):location.hash;
    const accepted=destination===location.hash?requested:readWorkspaceHash(destination);
    const overviewReady=previousTab==='overview'&&accepted.tab==='overview'&&state.pageData&&page.getAttribute('aria-busy')==='false'&&page.querySelector('[data-overview-adviser]');
    const localOverviewChange=overviewReady&&previousParams.toString()!==accepted.params.toString()&&overviewAdviserScope(previousParams)===overviewAdviserScope(accepted.params);
    if(!localOverviewChange)for(const controller of Object.values(extensionControllers))controller.deactivate?.();
    if(destination!==location.hash)history.replaceState(null,'',destination);
    state.renderedHash=destination;
    state.tab=['overview','customers','pipeline','quotes','tasks','inbox','activity','audit','settings',...extensionTabs].includes(accepted.tab)?accepted.tab:'overview';
    state.params=accepted.params;
    if(state.tab!=='agent'||state.params.has('id'))delete state.overviewQuestion;
    const updateIndicators=state.tab==='overview'&&previousTab==='overview'&&previousParams.toString()!==state.params.toString()&&['work','metrics','record','record_type'].every(key=>previousParams.get(key)===state.params.get(key));
    document.querySelectorAll('[data-nav]').forEach((el)=>{if(el.dataset.nav===state.tab)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
    document.body.dataset.workspaceTab=state.tab;document.body.dataset.workspaceRoute=destination||'#overview';document.getElementById('breadcrumb-current').textContent=t('nav.'+state.tab); document.title=t('nav.'+state.tab)+' · GYUTRON Workspace'; closeSidebar(); const record=state.params.get('record');const resource=state.params.get('record_type') || (state.tab==='inbox'?'intake/'+(state.params.get('resource') || 'leads'):schema[state.tab]?.resource);const routeHash=location.hash,routeFocus=document.activeElement,changedModule=previousTab!==state.tab;if(overviewReady&&(localOverviewChange||updateIndicators))syncOverviewLinks();
    const pendingPage=localOverviewChange?updateOverviewSections(previousParams):updateIndicators&&overviewReady?loadOverviewAdviser(state.loadId):loadPage();const expectedLoadId=state.loadId;pendingPage.then(()=>{if(state.loadId!==expectedLoadId||location.hash!==routeHash)return;if(changedModule&&request===routeSequence){const active=document.activeElement;if(!active||active===routeFocus||active===document.body||!active.isConnected){window.scrollTo?.({top:0,left:0,behavior:'instant'});document.getElementById('workspace-main')?.focus?.({preventScroll:true});}}if(record&&resource)openRecord(resource,record,true);});
  }
  function navigate(tab,params) { const target=workspaceHash(tab,params); if(location.hash===target)route();else location.hash=target; }
  function inboxActionParams() {
    const hash=location.hash;
    if(hash==='#inbox')return new URLSearchParams();
    return new URLSearchParams(hash.startsWith('#inbox?')?hash.slice('#inbox?'.length):state.params);
  }
  function changeFilter(key,value) { const params=state.tab==='inbox'?inboxActionParams():new URLSearchParams(state.params); if(value)params.set(key,value);else params.delete(key);params.delete('page');params.delete('record');params.delete('record_type'); navigate(state.tab,params); }
  function filterToolbar(tab,extra) {
    let filters='';
    if(tab==='customers')filters=filterSelect('status',['prospect','active','inactive'],'allStatuses');
    if(tab==='pipeline')filters=filterSelect('stage',stages,'allStages');
    if(tab==='tasks')filters=filterSelect('status',['open','in_progress','done'],'allStatuses')+filterSelect('priority',['low','normal','high','urgent'],'allPriorities');
    if(tab==='activity')filters=filterSelect('type',['note','call','email','meeting'],'allTypes');
    if(tab==='inbox')filters=inboxFilters();
    if(tab==='activity'&&(!state.params.get('sort')||state.params.get('sort')==='occurred_at')&&(!state.params.get('dir')||state.params.get('dir')==='desc'))extra=(extra||'')+'<span class="filter-order-hint">'+icon('clock')+esc(t('mostRecentActivity'))+'</span>';
    return '<div class="filter-toolbar"><form class="filter-group" data-filter-form><label class="search-field"><span class="sr-only">'+esc(t('search'))+'</span>'+iconSearch+'<input name="q" type="search" value="'+attr(state.params.get('q')||'')+'" placeholder="'+attr(t(tab==='customers'?'customerSearch':'searchPlaceholder'))+'"></label>'+filters+'<button class="button button-small filter-submit" type="submit" title="'+attr(t('search'))+'" aria-label="'+attr(t('search'))+'">'+icon('search')+'<span class="filter-submit-label">'+esc(t('search'))+'</span></button></form>'+(extra||'')+'</div>'+((tab==='tasks'&&state.params.get('overdue')==='true')||(tab==='pipeline'&&state.params.get('closed')==='false')?'<div class="filter-context">'+icon('filter')+'<strong>'+esc(t(tab==='tasks'?'overdueTasks':'openOpportunities'))+'</strong><button class="text-link" type="button" data-clear-filters>'+esc(t('clearFilters'))+'</button></div>':'');
  }
  function filterSelect(name,values,placeholder) { const selected=state.params.get(name);return '<label><span class="sr-only">'+esc(t(name))+'</span><select class="filter-select" data-filter="'+attr(name)+'" title="'+attr(values.includes(selected)?human(selected):t(placeholder))+'"><option value="">'+esc(t(placeholder))+'</option>'+values.map((value)=>'<option value="'+attr(value)+'"'+(selected===value?' selected':'')+'>'+esc(human(value))+'</option>').join('')+'</select></label>'; }
  function listQuery() { const params=new URLSearchParams(state.params);if(state.tab==='customers')params.set('with_contacts','true');if(state.tab==='activity'&&!params.has('sort')){params.set('sort','occurred_at');if(!params.has('dir'))params.set('dir','desc');}params.delete('record');params.delete('record_type'); if(!params.has('limit'))params.set('limit','25'); return params.toString(); }
  function exportButton(resource) { if(!can('export'))return ''; const params=new URLSearchParams(state.params);params.delete('page');params.delete('limit');params.delete('record');params.delete('record_type');params.set('resource',resource);params.set('language',state.lang);if(resource==='customers')params.set('with_contacts','true');return state.testMode?'<button class="button" type="button" data-demo-action="export" data-demo-path="export?'+attr(params.toString())+'">'+icon('download')+' '+esc(t('export'))+'</button>':'<a class="button" href="/admin/api/export?'+attr(params.toString())+'">'+icon('download')+' '+esc(t('export'))+'</a>'; }
  async function loadPage() {
    const id=++state.loadId; if(state.controller)state.controller.abort();state.controller=new AbortController();
    page.setAttribute('aria-busy','true');
    if(state.tab==='inbox')prepareIntake();
    else if(!((state.tab==='analytics'&&page.querySelector('.analytics-workspace'))||(state.tab==='catalog'&&page.querySelector('.catalog-workspace'))))page.innerHTML=heading(t('nav.'+state.tab),t('description.'+state.tab))+'<div class="loading-state"><span class="loading-bar" aria-label="'+attr(t('loading'))+'"></span></div>';
    try {
      if(state.tab==='overview'){const result=await api('dashboard',{signal:state.controller.signal});if(id!==state.loadId)return;state.pageData=unwrap(result);renderOverview(state.pageData);loadOverviewAdviser(id);}
      else if(state.tab==='customers'&&['overview','groups'].includes(customerPageKind())){const controller=await getCrmController();if(id!==state.loadId)return;await controller.loadCustomerView({page,params:new URLSearchParams(state.params),signal:state.controller.signal});}
      else if(state.tab==='settings'){await loadSettings(id);}
      else if(state.tab==='quotes'){const controller=await getQuotesController();if(id!==state.loadId)return;await controller.loadPage(new URLSearchParams(state.params),state.controller.signal);if(id!==state.loadId)return;}
      else if(extensionTabs.includes(state.tab)){const kind=['analytics','catalog'].includes(state.tab)?state.tab:['sources','reports','automations','rules'].includes(state.tab)?'operations':'intelligence';const controller=await getExtensionController(kind);if(id!==state.loadId)return;await controller.loadPage(new URLSearchParams(state.params),state.controller.signal);if(id!==state.loadId)return;}
      else { const resource=state.tab==='inbox'?'intake':state.tab==='audit'?'audit':schema[state.tab].resource; const params=listQuery();const result=await api(resource+'?'+params,{signal:state.controller.signal});if(id!==state.loadId)return;if(result.meta&&Number(result.meta.total)>0&&Number(result.meta.page)>Math.max(1,Number(result.meta.pages))){const lastPage=new URLSearchParams(state.params);lastPage.set('page',String(Math.max(1,Number(result.meta.pages))));navigate(state.tab,lastPage);return;}state.pageData=result;if(state.tab==='inbox')renderIntake(result);else if(state.tab==='audit')renderAudit(result);else renderList(state.tab,result); }
      if(id===state.loadId){page.setAttribute('aria-busy','false');document.getElementById('workspace-sync').textContent=t('lastSynced')+' '+new Intl.DateTimeFormat(localeCode(),{hour:'2-digit',minute:'2-digit'}).format(new Date());}
    }catch(error){if(error.name==='AbortError'||id!==state.loadId)return;page.setAttribute('aria-busy','false');const message=emptyState('errorTitle','', '<div class="error-banner" role="alert">'+esc(error.message)+'</div>'+(error.status===401?'<a class="button button-primary" href="/admin">'+esc(t('signIn'))+'</a>':'<button class="button" data-refresh type="button">'+esc(t('retry'))+'</button>')+(state.params.size>0&&(error.status===422||(error.status===404&&state.params.has('view_id')))?'<button class="button" type="button" data-clear-filters>'+esc(t(error.status===404?'resetView':'clearFilters'))+'</button>':''));const inboxResults=state.tab==='inbox'&&page.querySelector('[data-intake-results]');if(inboxResults){inboxResults.innerHTML=message;inboxResults.inert=false;inboxResults.setAttribute('aria-busy','false');}else page.innerHTML=heading(t('nav.'+state.tab),t('description.'+state.tab))+'<div class="data-panel">'+message+'</div>';}
  }
  async function loadOverviewAdviser(id){
    const host=page.querySelector('[data-overview-adviser]'),scope=overviewAdviserScope(state.params);
    const current=()=>{const route=readWorkspaceHash(location.hash);return id===state.loadId&&state.tab==='overview'&&route.tab==='overview'&&scope===overviewAdviserScope(route.params)&&page.querySelector('[data-overview-adviser]')===host;};
    if(!host)return;
    host.setAttribute('aria-busy','true');
    try{
      const controller=await getExtensionController('analytics');
      if(!current())return;
      const params=new URLSearchParams(state.params);
      for(const key of ['work','metrics','indicators','record','record_type'])params.delete(key);
      if(state.params.has('indicators'))params.set('metrics',state.params.get('indicators'));
      params.set('view','map');
      await controller.loadPage(params,state.controller.signal,host);
    }catch(error){
      if(current()&&error.name!=='AbortError')host.innerHTML='<p class="error-banner" role="alert">'+esc(overviewCopy('Operating trends could not be loaded.','经营趋势暂时无法加载。'))+'</p><button class="button" data-refresh type="button">'+esc(t('retry'))+'</button>';
    }finally{if(current())host.setAttribute('aria-busy','false');}
  }
  function overviewAdviserScope(params){
    const scope=new URLSearchParams(params);
    scope.delete('work');scope.delete('metrics');scope.sort();
    return scope.toString();
  }
  function syncOverviewLinks(){
    for(const tab of page.querySelectorAll('[data-overview-work]'))tab.setAttribute('href',overviewHash('work',tab.dataset.overviewWork));
    for(const tab of page.querySelectorAll('[data-overview-metrics]'))tab.setAttribute('href',overviewHash('metrics',tab.dataset.overviewMetrics));
    for(const link of page.querySelectorAll('[data-overview-adviser] a[href^="#overview?"]')){
      const target=readWorkspaceHash(link.getAttribute('href')).params;
      for(const key of ['work','metrics']){if(state.params.has(key))target.set(key,state.params.get(key));else target.delete(key);}
      link.setAttribute('href','#overview?'+target);
    }
  }
  async function updateOverviewSections(previous){
    if(previous.get('metrics')!==state.params.get('metrics')){
      const group=overviewMetricGroup(),grid=page.querySelector('.overview-metric-grid');
      grid.dataset.metricGroup=group;
      grid.innerHTML=overviewMetricCards(state.pageData,group);
      for(const tab of page.querySelectorAll('[data-overview-metrics]'))tab.setAttribute('aria-current',String(tab.dataset.overviewMetrics===group));
    }
    if(previous.get('work')===state.params.get('work'))return;
    const work=overviewWork(),all=page.querySelector('.overview-workbench-head .text-link');
    all.setAttribute('href',overviewWorkHref(work));
    all.innerHTML=esc(work==='tasks'?t('allTaskRecords'):t('viewAll'))+icon('arrow-right');
    for(const tab of page.querySelectorAll('[data-overview-work]')){
      const selected=tab.dataset.overviewWork===work;
      tab.setAttribute('aria-current',String(selected));
      if(selected)tab.setAttribute('aria-controls','overview-workbench-panel');else tab.removeAttribute('aria-controls');
    }
    await loadOverviewWorkbench(state.pageData,state.loadId,work);
  }
  const overviewCopy=(en,zh)=>state.lang==='zh'?zh:en;
  const overviewNumber=value=>Number.isSafeInteger(value)&&value>=0?new Intl.NumberFormat(localeCode()).format(value):'—';
  const overviewWork=(params=state.params)=>['rfqs','leads','pipeline','tasks','quotes'].includes(params.get('work'))?params.get('work'):'rfqs';
  const overviewMetricGroup=()=>['business','pipeline','intake'].includes(state.params.get('metrics'))?state.params.get('metrics'):'business';
  const overviewHash=(key,value)=>{const params=new URLSearchParams(state.params);params.delete('page');params.set(key,value);return '#overview?'+params;};
  const overviewWorkLabel=work=>work==='pipeline'?overviewCopy('Opportunities','商机'):work==='quotes'?t('nav.quotes'):t(work==='tasks'?'nav.tasks':work);
  const overviewWorkHref=work=>({rfqs:'#inbox?resource=rfqs&status=new',leads:'#inbox?resource=leads&status=new',pipeline:'#pipeline?closed=false',tasks:'#tasks',quotes:'#quotes'})[work];
  function overviewIntake(data,resource){const row=Array.isArray(data.intake)?data.intake.find(row=>row.resource===resource):null;return row&&Number.isSafeInteger(row.fresh)&&Number.isSafeInteger(row.total)&&row.fresh>=0&&row.total>=row.fresh?row:null;}
  function overviewWorkCount(data,work){if(work==='rfqs'||work==='leads')return overviewIntake(data,work)?.fresh;if(work==='pipeline')return data.counts?.open_opportunities;if(work==='tasks')return data.counts?.open_tasks;return undefined;}
  function overviewTime(value,label=''){if(!value)return '<span class="muted">—</span>';const raw=String(value),parsed=new Date(raw),absolute=date(raw,true);let visible=date(raw);if(raw.includes('T')&&!Number.isNaN(parsed.valueOf())){const elapsed=Date.now()-parsed.valueOf();if(elapsed>=0&&elapsed<60000)visible=overviewCopy('Just now','刚刚');else if(elapsed>=0&&elapsed<3600000)visible=new Intl.RelativeTimeFormat(localeCode(),{numeric:'auto'}).format(-Math.floor(elapsed/60000),'minute');else if(elapsed>=0&&elapsed<86400000)visible=new Intl.RelativeTimeFormat(localeCode(),{numeric:'auto'}).format(-Math.floor(elapsed/3600000),'hour');}return (label?'<span class="overview-date-label">'+esc(label)+'</span>':'')+'<time datetime="'+attr(raw)+'" title="'+attr(absolute)+'">'+esc(visible)+'</time>';}
  function overviewTaskAction(row){return can('write')&&!row.archived_at?'<button class="button button-subtle task-completion-action overview-task-completion" type="button" data-task-toggle="'+attr(recordId(row))+'" data-version="'+attr(row.version)+'" data-status="'+attr(row.status)+'" title="'+attr(t(row.status==='done'?'reopenTaskAction':'completeTaskAction'))+'" aria-label="'+attr(t(row.status==='done'?'reopenTaskAction':'completeTaskAction')+': '+row.title)+'" aria-pressed="'+(row.status==='done')+'">'+icon(row.status==='done'?'refresh-cw':'check')+'<span class="task-completion-label">'+esc(t(row.status==='done'?'reopenTaskShort':'completeTaskShort'))+'</span></button>':'';}
  function intakeRecord(row,resource){const product=(resource==='downloads'?row.requested_file:resource==='leads'?row.product_interest:row.product_model)||row.product_interest||row.product_model||row.requested_file||row.product_category||row.issue_type||'',subject=typeof row.subject==='string'?row.subject.trim():'',quantity=typeof row.quantity==='string'||typeof row.quantity==='number'?String(row.quantity).trim():'',contact=[row.company,row.name,row.email].filter(Boolean).join(' · '),timeline=typeof row.timeline==='string'?row.timeline.trim():'';return '<article class="overview-record intake-record" data-record-kind="'+attr(resource)+'"><div class="overview-record-main"><div class="overview-record-title">'+recordButton('intake/'+resource,row,subject||product||row.company||row.name||row.email||recordId(row))+'</div>'+(contact?'<div class="overview-record-contact" title="'+attr(contact)+'">'+esc(contact)+'</div>':'')+'<div class="overview-record-summary">'+intakePreview({...row,subject:''})+'</div></div><div class="overview-record-meta">'+(row.country?countryLabel(row.country):'')+(quantity?'<span class="overview-record-value"><span class="overview-value-label">'+esc(overviewCopy('Quantity','数量'))+'</span> '+esc(quantity)+'</span>':'')+badge(row.status)+'</div><div class="overview-record-date">'+overviewTime(row.created_at,t('createdAt'))+(timeline?'<div class="overview-record-timeline" title="'+attr(overviewCopy('Timeline','采购时间')+': '+timeline)+'">'+esc(overviewCopy('Timeline','采购时间'))+': '+esc(timeline)+'</div>':'')+'</div><div class="overview-record-actions"><button class="button button-subtle" type="button" data-record="intake/'+attr(resource)+'" data-id="'+attr(recordId(row))+'">'+esc(overviewCopy('Review','查看'))+icon('arrow-right')+'</button></div></article>';}
  function overviewRecord(row,work){if(work==='rfqs'||work==='leads')return intakeRecord(row,work);let title='',summary='',meta='',when='',actions='';if(work==='tasks'){title=recordButton('tasks',row,row.title);summary=esc(owner(row.owner_id));meta=badge(row.priority)+badge(row.status);when=overviewTime(row.due_date,t('dueDate'));actions=overviewTaskAction(row);if(isOverdue(row))when='<span class="due-overdue">'+when+'</span>';}
    if(work==='pipeline'){title=recordButton('opportunities',row,row.title);summary=esc(relatedCustomerName(row));meta=badge(row.stage)+(row.amount_minor!==null&&row.amount_minor!==undefined?'<strong class="overview-record-value">'+esc(money(row.amount_minor,row.currency))+'</strong>':'');when=overviewTime(row.expected_close_date,t('expectedClose'));actions='<button class="button button-subtle" type="button" data-record="opportunities" data-id="'+attr(recordId(row))+'">'+esc(t('details'))+icon('arrow-right')+'</button>';}
    if(work==='quotes'){const href='#quotes?id='+encodeURIComponent(recordId(row));title='<a class="record-link" href="'+attr(href)+'">'+esc(row.title||row.quote_number||recordId(row))+'</a>';summary=esc([row.quote_number,row.recipient_company||row.recipient_name].filter(Boolean).join(' · '));meta=badge(row.status)+(row.total_minor!==null&&row.total_minor!==undefined?'<strong class="overview-record-value">'+esc(money(row.total_minor,row.currency))+'</strong>':'');when=overviewTime(row.valid_until,overviewCopy('Valid until','有效期至'));actions='<a class="button button-subtle" href="'+attr(href+(row.status==='draft'&&can('write')?'&edit=1':''))+'">'+esc(row.status==='draft'&&can('write')?t('edit'):t('details'))+icon('arrow-right')+'</a>';}
    return '<article class="overview-record" data-record-kind="'+attr(work)+'"><div class="overview-record-main"><div class="overview-record-title">'+title+'</div><div class="overview-record-summary">'+summary+'</div></div><div class="overview-record-meta">'+meta+'</div><div class="overview-record-date">'+when+'</div><div class="overview-record-actions">'+actions+'</div></article>';
  }
  function overviewWorkbenchContent(rows,total,work){const numericTotal=Number.isSafeInteger(total)&&total>=rows.length?total:undefined;return '<div class="overview-workbench-scope" role="status">'+esc(overviewCopy('Showing ','显示 '))+overviewNumber(rows.length)+(numericTotal!==undefined?' / '+overviewNumber(numericTotal):'')+' '+esc(work==='tasks'?overviewCopy('open tasks · earliest due first','条未完成任务 · 按截止日期排序'):work==='rfqs'||work==='leads'?overviewCopy('new requests','条待处理请求'):t('results'))+'</div>'+(rows.length?'<div class="overview-record-list">'+rows.map(row=>overviewRecord(row,work)).join('')+'</div>':'<div class="empty-state empty-state-compact overview-workbench-state"><p>'+esc(work==='tasks'?overviewCopy('No open tasks','暂无未完成任务'):overviewCopy('No records in this worklist','此清单暂无记录'))+'</p><a class="text-link" href="'+attr(overviewWorkHref(work))+'">'+esc(t('viewAll'))+'</a></div>');}
  const overviewMetricTones={customers:'brand',pipeline:'work',tasks:'attention',inbox:'incoming',rfqs:'incoming',leads:'incoming',support:'attention',won:'success'};

  function overviewInsights(data){
    const counts=data.counts||{},requests=overviewIntake(data,'rfqs');
    const pipeline=Array.isArray(data.pipeline)&&data.pipeline.every(row=>Number.isSafeInteger(row?.count)&&row.count>=0)
      ?data.pipeline.reduce((total,row)=>total+row.count,0):undefined;
    const priorities=[
      {name:t('overdueTasks'),key:'tasks',value:counts.overdue_tasks,total:counts.open_tasks,scope:overviewCopy('open tasks','待办'),urgent:counts.overdue_tasks>0,href:'#tasks?overdue=true'},
      {name:overviewCopy('New quote requests','新报价请求'),key:'rfqs',value:requests?.fresh,total:requests?.total,scope:overviewCopy('requests','报价请求'),href:overviewWorkHref('rfqs')},
      {name:t('openOpportunities'),key:'pipeline',value:counts.open_opportunities,total:pipeline,scope:overviewCopy('opportunities','全部商机'),href:overviewWorkHref('pipeline')},
    ];
    const cards=priorities.map(item=>{
      const known=Number.isSafeInteger(item.value)&&item.value>=0;
      const comparable=known&&Number.isSafeInteger(item.total)&&item.total>=item.value;
      const signal=known&&item.urgent?' data-overview-signal="overdue"':'';
      const value=overviewNumber(item.value);
      const comparison=overviewCopy('Of '+item.scope,'占'+item.scope);
      const fraction=comparable?value+'/'+overviewNumber(item.total):'—';
      const shapeLabel=comparable?overviewCopy(value+' of '+overviewNumber(item.total)+' '+item.scope,'占'+item.scope+' '+value+'／'+overviewNumber(item.total)):
        overviewCopy('Share of '+item.scope+' unavailable','占'+item.scope+'比例暂不可用');
      const width=comparable&&item.total>0?item.value/item.total*100:0;
      const count=known&&item.value>0?'<span class="sr-only">'+value+'</span><span data-overview-countup="'+item.value+'" aria-hidden="true">'+value+'</span>':value;
      return '<a class="overview-insight-card" data-overview-metric="'+item.key+'"'+signal+' href="'+attr(item.href)+'"><h3>'+esc(item.name)+'</h3><div class="overview-insight-reading"><strong class="overview-insight-value">'+count+'</strong><span class="overview-insight-status" data-metric-compare aria-hidden="true">'+icon('arrow-right')+'<span>'+esc(comparison)+' <span class="overview-insight-ratio">'+fraction+'</span></span></span></div><div class="overview-insight-shape" data-metric-shape><svg width="100%" height="8" role="img" aria-label="'+attr(shapeLabel)+'"><rect class="overview-insight-track" width="100%" height="8"></rect><rect class="overview-insight-fill" width="'+width+'%" height="8"></rect></svg></div></a>';
    }).join('');
    const questionLabel=overviewCopy('Ask about your business','询问经营情况');
    const assistant='<form class="overview-assistant" data-overview-assistant><label for="overview-question">'+icon('agent')+'<span>'+esc(overviewCopy('Business assistant','经营助手'))+'</span></label><div class="overview-assistant-compose"><input id="overview-question" name="question" type="text" maxlength="6000" required autocomplete="off" aria-label="'+attr(questionLabel)+'" placeholder="'+attr(overviewCopy('Which customer requests should I follow up first?','哪些客户请求最需要我先跟进？'))+'"><button type="submit">'+esc(overviewCopy('Ask','提问'))+icon('arrow-right')+'</button></div></form>';
    return '<section class="overview-insights" aria-labelledby="overview-insights-title"><div class="overview-side-heading"><h2 id="overview-insights-title">'+esc(overviewCopy('Operational priorities','经营待办'))+'</h2><button type="button" class="text-link" data-overview-jump aria-controls="overview-adviser">'+esc(overviewCopy('Performance','经营表现'))+icon('chevron-down')+'</button></div><div class="overview-insight-grid">'+cards+'</div>'+(can('write')?assistant:'')+'</section>';
  }

  let overviewCountersAnimated=false;
  function animateOverviewCounters(){
    if(overviewCountersAnimated||typeof window.requestAnimationFrame!=='function')return;
    const counters=Array.from(page.querySelectorAll('[data-overview-countup]'),node=>({node,target:Number(node.dataset.overviewCountup),final:node.textContent}));
    if(!counters.length)return;
    overviewCountersAnimated=true;
    const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if(motion?.matches)return;
    const started=window.performance.now(),zero=overviewNumber(0),duration=400;
    for(const {node} of counters)node.textContent=zero;
    function frame(now){
      if(!counters[0].node.isConnected)return;
      const progress=motion?.matches?1:Math.min(1,Math.max(0,(now-started)/duration));
      for(const {node,target,final} of counters)node.textContent=progress===1?final:overviewNumber(Math.floor(target*progress));
      if(progress<1)window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function overviewProfile(){
    const principal=state.principal||{},name=principal.name||principal.email||overviewCopy('Workspace user','工作区用户');
    const parts=name.split(' · ')[0].split('@')[0].trim().split(/[\s._-]+/u).filter(Boolean);
    const initials=(parts.length>1?[...parts[0]][0]+[...parts.at(-1)][0]:[...(parts[0]||name)].slice(0,2).join('')).toLocaleUpperCase(localeCode());
    return '<section class="panel overview-profile" aria-label="'+attr(overviewCopy('Workspace profile','工作区身份'))+'"><div class="overview-profile-identity"><span class="overview-profile-avatar" aria-hidden="true">'+esc(initials)+'</span><div><h2 class="overview-profile-name">'+esc(name)+'</h2>'+(principal.role?'<span class="overview-profile-role">'+esc(t('role.'+principal.role))+'</span>':'')+'</div></div><div class="overview-profile-links"><a class="text-link" href="#settings">'+esc(t('nav.settings'))+icon('arrow-right')+'</a></div></section>';
  }

  function overviewPriorities(data){
    const available=Array.isArray(data.upcomingTasks),tasks=available?data.upcomingTasks.slice(0,3):[];
    const list=tasks.length?'<ul class="overview-priority-list">'+tasks.map(row=>'<li class="overview-priority-row">'+recordButton('tasks',row,row.title)+'<div class="overview-priority-meta'+(isOverdue(row)?' due-overdue':'')+'">'+(row.due_date?overviewTime(row.due_date,isOverdue(row)?t('overdue'):t('dueDate')):'<span>'+esc(overviewCopy('No due date','未设截止日期'))+'</span>')+badge(row.priority)+'</div></li>').join('')+'</ul>':'<p class="section-note">'+esc(available?overviewCopy('No open tasks','暂无未完成任务'):overviewCopy('Task records unavailable','任务记录暂不可用'))+'</p>';
    return '<section class="panel overview-priorities" aria-labelledby="overview-priorities-title"><div class="overview-side-heading"><h2 id="overview-priorities-title">'+esc(overviewCopy('Task queue','待办任务'))+'</h2>'+viewLink('tasks')+'</div>'+list+'</section>';
  }

  async function loadOverviewCatalogue(loadId,signal){
    const target=page.querySelector('[data-overview-catalogue]');
    if(!target||!signal||signal.aborted)return;
    const current=()=>loadId===state.loadId&&state.tab==='overview'&&!signal.aborted&&target.isConnected;
    try{
      if(typeof IntersectionObserver==='function')await new Promise(resolve=>{
        const watcher=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))finish();},{rootMargin:'240px'});
        function finish(){watcher.disconnect();signal.removeEventListener('abort',finish);resolve();}
        signal.addEventListener('abort',finish,{once:true});
        watcher.observe(target);
      });
      if(!current())return;
      const result=await api('catalog?page=1&limit=6&locale='+state.lang,{signal});
      if(!current())return;
      if(!Array.isArray(result.data))throw new Error('Invalid catalogue response');
      const products=result.data.filter(row=>row?.id&&(row.title||row.model)).slice(0,6);
      if(!products.length){
        target.innerHTML='<p class="section-note">'+esc(overviewCopy('No products in the catalogue','目录暂无商品'))+'</p>';
        return;
      }
      const items=products.map(row=>{
        const name=row.title||row.model,detail=[row.model!==name?row.model:'',row.category_title].filter(Boolean).join(' · ');
        let source='';
        if(typeof row.image==='string'&&/^\/(?![\/\\])/.test(row.image)){
          const url=new URL(row.image,location.origin);
          if(url.origin===location.origin&&!url.pathname.startsWith('//'))source=url.pathname+url.search;
        }
        return '<li><a class="overview-catalogue-item" href="#catalog?id='+attr(encodeURIComponent(row.id))+'"><span class="overview-catalogue-image" aria-hidden="true"><span'+(source?' hidden':'')+'>'+icon('archive')+'</span>'+(source?'<img src="'+attr(source)+'" alt="" loading="lazy" decoding="async">':'')+'</span><strong class="overview-catalogue-name">'+esc(name)+'</strong><span class="overview-catalogue-meta">'+esc(detail)+'</span></a></li>';
      }).join('');
      const provenance=result.meta?.source==='demo_catalogue'?overviewCopy('Test catalogue','演示商品目录'):overviewCopy('GYUTRON product catalogue','GYUTRON 商品目录');
      target.innerHTML='<ul class="overview-catalogue-grid">'+items+'</ul><p class="section-note">'+esc(provenance)+'</p>';
      for(const image of target.querySelectorAll('img')){
        const fallback=()=>{image.previousElementSibling.hidden=false;image.remove();};
        image.addEventListener('error',fallback,{once:true});
        if(image.complete&&!image.naturalWidth)fallback();
      }
    }catch(error){
      if(current()&&error.name!=='AbortError')target.innerHTML='<p class="section-note" role="alert">'+esc(overviewCopy('The product catalogue could not be loaded.','暂时无法读取商品目录。'))+'</p><button class="button" type="button" data-catalogue-retry>'+esc(t('retry'))+'</button>';
    }finally{
      if(current())target.setAttribute('aria-busy','false');
    }
  }

  function overviewStageCount(pipeline,stage){return pipeline.filter(row=>row.stage===stage).reduce((sum,row)=>sum+Number(row.count||0),0);}
  function overviewMetricCards(data,group){
    const counts=data.counts||{},business=[['customers',counts.customers,'customers','#customers','viewAll'],['openOpportunities',counts.open_opportunities,'pipeline','#pipeline?closed=false','viewAll'],['openTasks',counts.open_tasks,'tasks','#tasks','allTaskRecords'],['overdueTasks',counts.overdue_tasks,'overdue','#tasks?overdue=true','viewAll'],['unreadIntake',overviewIntake(data,'leads')?.fresh,'inbox','#inbox?resource=leads&status=new','openInbox'],['rfqs',overviewIntake(data,'rfqs')?.fresh,'rfqs','#inbox?resource=rfqs&status=new','openInbox']];
    const cards=group==='pipeline'?stages.map(stage=>[human(stage),overviewStageCount(data.pipeline||[],stage),stage,'#pipeline?stage='+stage,'viewAll']):group==='intake'?['rfqs','leads','support','downloads'].map(resource=>{const row=overviewIntake(data,resource);return[t(resource),row?overviewNumber(row.fresh)+' / '+overviewNumber(row.total):'—',resource,'#inbox?resource='+resource,'openInbox'];}):business;
    return cards.map(([label,value,key,href,action])=>{
       const urgent=key==='overdue'&&Number(value)>0,tone=urgent?'danger':overviewMetricTones[key]||'quiet';
       return '<a href="'+attr(href)+'" class="metric-card overview-metric-card'+(urgent?' metric-alert':'')+'" data-kpi="'+attr(key)+'" data-kpi-tone="'+tone+'"><div class="metric-label">'+esc(group==='business'?t(label):label)+'</div><span class="metric-icon" aria-hidden="true">'+icon(key==='overdue'?'clock':group==='pipeline'?'pipeline':key==='rfqs'?'file-text':key)+'</span><div class="metric-value">'+esc(typeof value==='string'?value:overviewNumber(value))+'</div>'+(group==='intake'?'<span class="overview-metric-caption">'+esc(overviewCopy('New / total','待处理 / 总计'))+'</span>':'')+'<div class="metric-detail sr-only">'+esc(t(action))+icon('arrow-right')+'</div></a>';
      }).join('');
  }

  function renderOverview(data) {
    const counts=data.counts||{},work=overviewWork(),group=overviewMetricGroup(),pipeline=data.pipeline||[],totals={},latest=data.recentActivities||[];
    pipeline.forEach(row=>{if(!['won','lost'].includes(row.stage)){const currency=row.currency||'USD';totals[currency]=(totals[currency]||0n)+minorInteger(row.amount_minor_exact??row.amount_minor??0);}});
    const metricActions='<div class="overview-metric-actions"><button class="button" type="button" data-refresh>'+icon('refresh-cw')+' '+esc(t('refresh'))+'</button>'+createButton('customers')+'</div>';
    page.innerHTML=heading(t('nav.overview'),'','')+'<div class="overview-home"><div class="overview-home-main">'+overviewInsights(data)+
      '<section class="overview-metrics" aria-label="'+attr(overviewCopy('Business metrics','业务指标'))+'"><div class="overview-metrics-header"><nav class="overview-metric-tabs" aria-label="'+attr(overviewCopy('Metric categories','指标分类'))+'">'+[['business',overviewCopy('Business','业务概览')],['pipeline',overviewCopy('Pipeline','商机阶段')],['intake',overviewCopy('Website requests','网站请求')]].map(([key,label])=>'<a href="'+attr(overviewHash('metrics',key))+'" data-overview-metrics="'+key+'" aria-current="'+(group===key?'true':'false')+'">'+esc(label)+'</a>').join('')+'</nav>'+metricActions+'</div><div class="metric-grid overview-metric-grid" data-metric-group="'+group+'">'+overviewMetricCards(data,group)+'</div></section>'+
      '<section class="panel overview-workbench"><div class="overview-workbench-head"><h2>'+esc(overviewCopy('Business workbench','业务工作台'))+'</h2><a class="text-link" href="'+attr(overviewWorkHref(work))+'">'+esc(work==='tasks'?t('allTaskRecords'):t('viewAll'))+icon('arrow-right')+'</a></div><nav class="overview-workbench-tabs" aria-label="'+attr(overviewCopy('Business worklists','业务清单'))+'">'+['rfqs','leads','pipeline','tasks','quotes'].map(key=>'<a href="'+attr(overviewHash('work',key))+'" data-overview-work="'+key+'" aria-current="'+(key===work?'true':'false')+'"'+(key===work?' aria-controls="overview-workbench-panel"':'')+'>'+icon(({rfqs:'file-text',leads:'inbox',pipeline:'pipeline',tasks:'tasks',quotes:'file-text'})[key])+'<span>'+esc(overviewWorkLabel(key))+'</span><strong class="overview-tab-count" data-overview-count="'+key+'">'+overviewNumber(overviewWorkCount(data,key))+'</strong></a>').join('')+'</nav><div id="overview-workbench-panel" data-work="'+work+'" aria-busy="'+(work!=='tasks')+'">'+(work==='tasks'?overviewWorkbenchContent((data.upcomingTasks||[]).slice(0,6),counts.open_tasks,work):'<div class="loading-state overview-workbench-state" role="status"><span class="loading-bar"></span><p>'+esc(t('loading'))+'</p></div>')+'</div></section>'+
      '<section id="overview-adviser" class="overview-adviser" data-overview-adviser aria-label="'+attr(overviewCopy('Performance','经营表现'))+'" aria-busy="true" tabindex="-1"><div class="loading-state"><span class="loading-bar" aria-label="'+attr(t('loading'))+'"></span></div></section>'+
      '<section class="panel overview-pipeline-detail"><div class="panel-heading"><h2>'+esc(t('pipelineOverview'))+'</h2>'+viewLink('pipeline')+'</div><div class="stage-summary">'+stages.map(stage=>{const count=overviewStageCount(pipeline,stage);return '<div data-stage="'+stage+'"><a class="overview-stage-link" href="#pipeline?stage='+attr(stage)+'" aria-label="'+attr(human(stage)+' · '+overviewNumber(count))+'"><div class="stage-label">'+esc(human(stage))+'</div><div class="stage-bar"></div><div class="stage-count">'+count+'</div></a></div>';}).join('')+'</div><div class="pipeline-totals">'+(Object.keys(totals).length?Object.entries(totals).map(([currency,total])=>'<div>'+esc(currency)+'<strong>'+esc(money(total,currency))+'</strong></div>').join(''):'<span class="muted">'+esc(t('noStageRecords'))+'</span>')+'<span class="muted">'+esc(t('currencyNote'))+'</span></div></section>'+
      '<section class="panel overview-catalogue" aria-labelledby="overview-catalogue-title"><div class="section-heading"><h2 id="overview-catalogue-title">'+esc(overviewCopy('Product catalogue','商品目录'))+'</h2>'+viewLink('catalog')+'</div><div data-overview-catalogue aria-busy="true" tabindex="-1"><div class="loading-state overview-workbench-state" role="status"><span class="loading-bar"></span><p>'+esc(t('loading'))+'</p></div></div></section>'+
      (counts.customers===0?'<div class="notice-strip"><div><h3>'+esc(t('getStarted'))+'</h3><p>'+esc(t('getStartedDescription'))+'</p></div>'+createButton('customers')+'</div>':'')+'</div><aside class="overview-home-side" aria-label="'+attr(overviewCopy('Workspace and activity','工作区与活动'))+'">'+overviewProfile()+overviewPriorities(data)+
      '<section class="panel overview-activity-panel"><div class="panel-heading overview-side-heading"><h2>'+esc(t('recentActivity'))+'</h2>'+viewLink('activity')+'</div><div class="list-stack">'+(latest.length?latest.slice(0,6).map(activityItem).join(''):'<div class="empty-state empty-state-compact"><p>'+esc(t('noRecentActivity'))+'</p>'+createButton('activity')+'</div>')+'</div></section>'+
      '<div id="overview-operations" class="overview-side-operations wb-grid"><section class="panel"><div class="loading-state"><span class="loading-bar"></span></div></section><section class="panel"><div class="loading-state"><span class="loading-bar"></span></div></section></div></aside></div>';
    animateOverviewCounters();
    loadOverviewOperations(state.loadId);loadOverviewCatalogue(state.loadId,state.controller?.signal);if(work!=='tasks'||!Array.isArray(data.upcomingTasks))loadOverviewWorkbench(data,state.loadId,work);
    const inboxCount=document.getElementById('inbox-count');inboxCount.textContent=String(counts.unread_intake||0);inboxCount.hidden=!Number(counts.unread_intake);
  }
  let overviewWorkRequest=0;
  async function loadOverviewWorkbench(data,loadId,work){
    const request=++overviewWorkRequest,target=document.getElementById('overview-workbench-panel');
    if(!target)return;
    const current=()=>{
      const destination=readWorkspaceHash(location.hash);
      return request===overviewWorkRequest&&loadId===state.loadId&&state.tab==='overview'&&overviewWork()===work&&
        destination.tab==='overview'&&overviewWork(destination.params)===work&&target.isConnected&&document.getElementById('overview-workbench-panel')===target;
    };
    target.dataset.work=work;
    target.setAttribute('aria-busy','true');
    target.innerHTML='<div class="loading-state overview-workbench-state" role="status"><span class="loading-bar"></span><p>'+esc(t('loading'))+'</p></div>';
    try{
      let rows,total;
      if(work==='tasks'){
        if(!Array.isArray(data.upcomingTasks))throw new Error(t('unexpectedResponse'));
        rows=data.upcomingTasks.slice(0,6);
        total=data.counts?.open_tasks;
      }else{
        const path=work==='rfqs'||work==='leads'?'intake?resource='+work+'&status=new&limit=6':work==='pipeline'?'opportunities?closed=false&limit=6':'quotes?limit=6';
        const result=await api(path,{signal:state.controller?.signal});
        if(!current())return;
        if(!Array.isArray(result.data))throw new Error(t('unexpectedResponse'));
        rows=result.data;
        total=result.meta?.total;
      }
      if(!current())return;
      const numericTotal=Number.isSafeInteger(total)&&total>=rows.length?total:undefined;
      const count=page.querySelector('[data-overview-count="'+work+'"]');
      if(count)count.textContent=overviewNumber(numericTotal);
      target.innerHTML=overviewWorkbenchContent(rows,numericTotal,work);
    }catch(error){
      if(!current())return;
      target.innerHTML='<div class="overview-workbench-state"><div class="error-banner" role="alert">'+esc(error.message)+'</div><button class="button" type="button" data-refresh'+(work==='tasks'?'':' data-workbench-retry')+'>'+esc(t('retry'))+'</button></div>';
    }finally{
      if(current())target.setAttribute('aria-busy','false');
    }
  }
  async function loadOverviewOperations(loadId){const results=await Promise.allSettled([api('operations/reports?limit=3'),api('operations/runs?limit=5')]);if(loadId!==state.loadId||state.tab!=='overview')return;const target=document.getElementById('overview-operations');if(!target)return;target.innerHTML=results.map((result,index)=>{const tab=index?'automations':'reports';const rows=result.status==='fulfilled'?result.value.data||[]:[];return '<section class="panel"><div class="panel-heading"><h2>'+esc(t('nav.'+tab))+'</h2>'+viewLink(tab)+'</div><div class="list-stack">'+(result.status==='rejected'?'<p class="section-note">'+esc(result.reason.message)+'</p>':rows.length?rows.map(row=>'<div class="stack-item"><div class="stack-main"><a class="record-link" href="#'+tab+'?id='+attr(row.id)+'">'+esc(row.title||human(row.kind)||row.id)+'</a><div class="stack-meta">'+esc(date(row.created_at,true))+'</div></div>'+badge(row.status)+'</div>').join(''):'<div class="empty-state empty-state-compact"><p>'+esc(t('noResults'))+'</p>'+viewLink(tab)+'</div>')+'</div></section>';}).join('');}
  function activityTypeIcon(type){return icon(({meeting:'calendar',email:'mail',call:'phone',note:'file-text'})[type]||'activity');}
  function activityDate(row){const value=row.occurred_at||row.created_at,parsed=new Date(value);return value&&!Number.isNaN(parsed.valueOf())?'<time datetime="'+attr(parsed.toISOString())+'">'+esc(date(value,true))+'</time>':esc(date(value,true));}
  function activityItem(row) { return '<div class="stack-item activity-item"><span class="activity-mark '+attr(row.type || 'note')+'" aria-hidden="true">'+activityTypeIcon(row.type||'note')+'</span><div class="stack-main">'+recordButton('activities',row,row.subject || row.summary || row.event_type)+'<div class="stack-meta">'+badge(row.type || 'note')+'<span>'+esc(row.customer_name || actorName(row))+'</span></div></div><span class="stack-end">'+activityDate(row)+'</span></div>'; }
  const localToday=()=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:state.timezone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const get=(type)=>parts.find((part)=>part.type===type).value;return get('year')+'-'+get('month')+'-'+get('day');};
  const isOverdue=(row)=>row.due_date && row.status!=='done' && row.due_date < localToday();
  function renderList(tab,result) {
    const rows=Array.isArray(result.data)?result.data:[];const meta=result.meta || {total:rows.length,page:1,limit:25};const resource=schema[tab].resource;
    const boardToggle=tab==='pipeline'?'<div class="view-toggle"><button type="button" data-view="board" aria-pressed="'+(state.pipelineMode==='board')+'">'+esc(t('board'))+'</button><button type="button" data-view="table" aria-pressed="'+(state.pipelineMode==='table')+'">'+esc(t('table'))+'</button></div>':'';
    const customerList=tab==='customers',pool=customerList&&customerPageKind()==='pool';
    const isArchive=state.params.get('archived')==='true';
    const listFooter=customerList?customerPagination(meta):pagination(meta);
    const panelClass='data-panel'+(customerList?' customer-list-panel':'');
    let content='';
    if(rows.length){if(tab==='pipeline'&&state.pipelineMode==='board')content='<div class="pipeline-board-results">'+renderKanban(rows,meta)+pagination(meta)+'</div>';else content='<div class="'+panelClass+'">'+renderTable(tab,rows)+listFooter+'</div>';}
    else {
      const filtered=(customerList?customerFilterKeys:['q','status','stage','priority','type','archived']).some(key=>state.params.has(key));
      const archive=customerList&&isArchive;
      const emptyTitle=filtered?'noResults':pool?'customerNoPool':archive?'customerNoArchived':schema[tab].empty;
      const emptyDescription=filtered?'noResultsDescription':pool||archive?'':schema[tab].description;
      content='<div class="'+panelClass+'">'+emptyState(emptyTitle,emptyDescription,filtered?'<button class="button" type="button" data-clear-filters>'+esc(t('clearFilters'))+'</button>':pool||isArchive?'':createButton(tab))+(customerList?listFooter:'')+'</div>';
    }
    const distributions={pipeline:['stage',stages],tasks:['status',['open','in_progress','done']],activity:['type',['note','call','email','meeting']]};
    const [dimension,values]=distributions[tab]||[];
    const totals=tab==='pipeline'&&hasStageTotals(rows,meta)?meta.stage_counts:null;
    const actions=exportButton(resource)+(pool||customerList&&isArchive?'':createButton(tab));
    page.innerHTML=(customerList?customerHeading(actions):heading(t('nav.'+tab),t('description.'+tab),actions))+'<div class="connected-record-list">'+filterToolbar(tab,boardToggle)+(isArchive&&!customerList?'<div class="info-banner">'+esc(t('archivedHint'))+'</div>':'')+(tab==='pipeline'?pipelineScopeSummary(rows,meta):'')+(dimension&&state.params.get('archived')!=='true'?recordDistribution(rows,dimension,values,totals):'')+content+'</div>';
    if(can('archive')&&['pipeline','tasks'].includes(tab)){const actions=document.querySelector('.heading-actions');actions.insertAdjacentHTML('afterbegin','<button class="button button-subtle" type="button" data-toggle-archived>'+esc(state.params.get('archived')==='true'?t('activeRecords'):t('archivedRecords'))+'</button>');}
    if(['customers','pipeline','tasks'].includes(tab)){const loadId=state.loadId;getCrmController().then(controller=>{if(loadId===state.loadId)controller.decorateList({tab,resource,result,page});}).catch(error=>toast(error.message,true));}
  }
  function recordDistribution(rows,dimension,values,totals=null){
    const buckets=values.map((value,index)=>({value,index,count:totals?totals[value]:rows.filter(row=>row[dimension]===value).length})).filter(bucket=>bucket.count>0);
    if(buckets.length<2)return '';
    const title=dimension==='status'?overviewCopy('Status distribution','状态分布'):dimension==='stage'?overviewCopy('Stage distribution','阶段分布'):overviewCopy('Activity mix','活动构成');
    const total=buckets.reduce((sum,bucket)=>sum+bucket.count,0);
    const share=count=>new Intl.NumberFormat(localeCode(),{style:'percent',maximumFractionDigits:1}).format(count/total);
    const links=buckets.map(({value,index,count})=>{
      const scope=new URLSearchParams(state.params);
      scope.set(dimension,value);
      for(const key of ['page','record','record_type'])scope.delete(key);
      const label=human(value)+' · '+overviewNumber(count)+' ('+share(count)+')';
      return '<a href="'+attr(workspaceHash(state.tab,scope))+'" data-distribution-color="'+index+'" data-distribution-key="'+attr(value)+'" title="'+attr(label)+'" aria-label="'+attr(label)+'"><span>'+esc(human(value))+'</span><strong>'+esc(overviewNumber(count))+'</strong></a>';
    });
    let offset=0;
    const segments=buckets.map(({value,index,count})=>{
      const shape='<rect class="record-distribution-segment" data-distribution-color="'+index+'" data-distribution-key="'+attr(value)+'" x="'+offset+'" width="'+count+'" height="7"><title>'+esc(human(value)+' · '+overviewNumber(count)+' ('+share(count)+')')+'</title></rect>';
      offset+=count;
      return shape;
    });
    return '<section class="record-distribution" aria-label="'+attr(title)+'"><div class="record-distribution-title">'+icon('analytics')+'<h2>'+esc(title)+'</h2><span>'+esc(totals?overviewCopy('All matching records','全部匹配记录'):overviewCopy('This page','当前页'))+'</span></div><svg class="record-distribution-track" viewBox="0 0 '+offset+' 7" preserveAspectRatio="none" aria-hidden="true" focusable="false">'+segments.join('')+'</svg><div class="record-distribution-legend">'+links.join('')+'</div></section>';
  }
  function customerTime(value) {
    const time=new Date(value||'').valueOf();
    if(!Number.isFinite(time))return '—';
    const days=Math.floor((Date.now()-time)/86400000);
    const display=days>=0&&days<14?(days===0?overviewCopy('Today','今天'):new Intl.RelativeTimeFormat(localeCode(),{numeric:'always'}).format(-days,'day')):date(value);
    return '<time datetime="'+attr(value)+'" title="'+attr(date(value,true))+'">'+esc(display)+'</time>';
  }
  function customerStageCell(row,editable) {
    const choices=customerChoices('customer_stage'),stage=row.customer_stage||'unset',label=t('customerStage');
    if(!editable)return esc(customerChoice('customer_stage',stage));
    return '<select class="customer-stage-select" data-customer-inline="customer_stage" data-customer-id="'+attr(recordId(row))+'" aria-label="'+attr(label+' · '+row.name)+'">'+choices.map(([value,caption])=>'<option value="'+attr(value)+'"'+(stage===value?' selected':'')+'>'+esc(caption)+'</option>').join('')+'</select>';
  }
  function customerIntentCell(row,editable) {
    const level=Number(row.purchase_intent)||0,name=t('customerIntent')+' · '+row.name,choices=customerChoices('purchase_intent');
    const stars=[1,2,3].map(value=>{
      const active=value<=level,selected=level===value,description=selected?overviewCopy('Clear purchase intent','清除采购意向'):choices[value][1];
      return editable?'<button type="button" class="customer-intent-star" aria-pressed="'+selected+'" data-filled="'+active+'" data-customer-inline="purchase_intent" data-customer-id="'+attr(recordId(row))+'" data-rating="'+(selected?0:value)+'" aria-label="'+attr(name+' · '+description)+'" title="'+attr(description)+'"><span aria-hidden="true">★</span></button>':'<span class="customer-intent-star" data-filled="'+active+'" aria-hidden="true">★</span>';
    }).join('');
    return '<div class="customer-intent" '+(editable?'role="group"':'role="img"')+' aria-label="'+attr(name+' · '+choices[level][1])+'">'+stars+'</div>';
  }
  function customerCells(row) {
    const name=String(customerDisplayName(row));
    const status=badge(row.archived_at?'archived':row.status),country=countryLabel(row.country);
    const mark='<span aria-hidden="true" class="customer-account-mark" data-tone="'+String(name.codePointAt(0)%4)+'">'+esc(initials(name))+'</span>';
    const subtitle=[row.website,row.primary_contact_name,row.contact_name,row.primary_contact_email,row.email].find(value=>typeof value==='string'&&value.trim());
    const identity='<div class="customer-account">'+mark+'<div class="customer-account-text">'+recordButton('customers',row,name)+(subtitle?'<div class="cell-sub">'+esc(subtitle.trim())+'</div>':'')+'</div></div>';
    const followup=row.last_followup_type?'<strong>'+esc(human(row.last_followup_type))+'</strong>'+(row.last_followup_summary?'<small title="'+attr(row.last_followup_summary)+'">'+esc(row.last_followup_summary)+'</small>':''):'<span>'+esc(t('customerNoFollowup'))+'</span>';
    const editable=can('write')&&!row.archived_at&&!row.in_pool;
    const cells={
      name:identity, contact_name:esc(row.primary_contact_name||row.contact_name||t('none'))+'<div class="cell-sub">'+esc(row.primary_contact_email||row.email||'')+'</div>',
      status, country, owner_id:ownerChip(row.owner_id), created_at:esc(date(row.created_at)),
      customer_stage:customerStageCell(row,editable), last_followup_type:followup,
      last_updated_at:customerTime(row.last_updated_at||row.updated_at), purchase_intent:customerIntentCell(row,editable),
      annual_purchase_band:esc(customerChoice('annual_purchase_band',row.annual_purchase_band||'unset')),
      purchase_category:esc(row.purchase_category||t('none')), customer_source:esc(row.customer_source||t('none')),
    };
    return customerColumns.map(([field])=>'<td data-customer-column="'+field+'"'+(field==='name'?' class="cell-primary"':'')+(defaultCustomerColumns.includes(field)?'':' hidden')+'>'+cells[field]+'</td>').join('');
  }
  function customerRowActions(row){
    const id=attr(recordId(row)),name=String(customerDisplayName(row));
    if(row.in_pool||customerPageKind()==='pool')return can('write')?'<button class="customer-row-link" type="button" data-customer-claim="'+id+'" aria-label="'+attr(t('customerClaim')+' · '+name)+'">'+esc(t('customerClaim'))+'</button>':'—';
    const edit=can('write')&&!row.archived_at,label=edit?overviewCopy('Quick edit','快捷编辑'):t('details');
    const record='<button class="customer-row-link" type="button" data-record="customers" data-id="'+id+'"'+(edit?' data-quick-edit':'')+' aria-label="'+attr(label+' · '+name)+'">'+esc(label)+'</button>';
    if(!edit)return record;
    const pinned=Boolean(row.is_pinned),pinVerb=pinned?overviewCopy('Unpin customer','取消置顶'):overviewCopy('Pin customer','置顶客户');
    const pin='<button class="customer-row-link" type="button" data-customer-pin="'+id+'" aria-label="'+attr(pinVerb+' · '+name)+'" title="'+attr(pinVerb)+'" aria-pressed="'+pinned+'">'+esc(pinned?overviewCopy('Unpin','取消置顶'):overviewCopy('Pin','置顶'))+'</button>';
    const mayReturn=state.principal.role!=='sales'||row.owner_id===state.principal.id;
    return pin+record+(mayReturn?'<button class="customer-row-link" type="button" data-customer-return="'+id+'" aria-label="'+attr(t('customerReturn')+' · '+name)+'">'+esc(t('customerReturn'))+'</button>':'');
  }
  function renderCustomerTable(rows){
    const pool=customerPageKind()==='pool';
    const heads=customerColumns.map(([field,label],index)=>'<th scope="col" data-customer-column="'+field+'"'+(index===0?' class="record-list-identity"':'')+(defaultCustomerColumns.includes(field)?'':' hidden')+'>'+esc(t(pool&&field==='owner_id'?'customerPreviousOwner':label))+'</th>').join('');
    return '<div class="table-wrap record-list-scroll customer-list-scroll" tabindex="0" role="region" aria-label="'+attr(t(customerTitles[customerPageKind()]))+'"><table class="customer-list-table"><thead><tr>'+heads+'<th class="customer-list-actions" scope="col">'+esc(t('action'))+'</th></tr></thead><tbody>'+rows.map(row=>'<tr>'+customerCells(row)+'<td class="cell-actions customer-list-actions"><div>'+customerRowActions(row)+'</div></td></tr>').join('')+'</tbody></table></div>';
  }
  function renderTable(tab,rows) {
    if(tab==='customers')return renderCustomerTable(rows);
    const columns=tab==='pipeline'?['opportunity','customer','stage','amount','expectedClose','owner']:tab==='tasks'?['title','status','priority','customer','dueDate','owner']:['subject','type','customer','actor','occurredAt'];
    return '<div class="table-wrap record-list-scroll" tabindex="0" role="region" aria-label="'+attr(t('nav.'+tab))+'"><table><thead><tr>'+columns.map((column,index)=>'<th scope="col"'+(index===0?' class="record-list-identity"':'')+'>'+esc(t(column))+'</th>').join('')+'<th scope="col"><span class="sr-only">'+esc(t('action'))+'</span></th></tr></thead><tbody>'+rows.map((row)=>{const resource=schema[tab].resource;let cells='';
      if(tab==='pipeline')cells='<td class="cell-primary">'+recordButton(resource,row,row.title)+'<div class="cell-sub cell-mono">'+esc(recordId(row))+'</div></td><td>'+esc(relatedCustomerName(row))+'</td><td>'+badge(row.archived_at?'archived':row.stage)+'</td><td class="cell-amount">'+esc(money(row.amount_minor,row.currency))+'</td><td class="no-wrap">'+esc(date(row.expected_close_date))+'</td><td>'+ownerChip(row.owner_id)+'</td>';
      if(tab==='tasks')cells='<td class="cell-primary"><div class="status-inline">'+(can('write')&&!row.archived_at?'<button class="icon-button task-completion-action" type="button" data-task-toggle="'+attr(recordId(row))+'" data-version="'+attr(row.version)+'" data-status="'+attr(row.status)+'" title="'+attr(t(row.status==='done'?'reopenTaskAction':'completeTaskAction'))+'" aria-label="'+attr(t(row.status==='done'?'reopenTaskAction':'completeTaskAction')+': '+row.title)+'" aria-pressed="'+(row.status==='done')+'">'+icon(row.status==='done'?'refresh-cw':'check')+'<span class="task-completion-label">'+esc(t(row.status==='done'?'reopenTaskShort':'completeTaskShort'))+'</span></button>':'')+recordButton(resource,row,row.title,'table-task-title '+(row.status==='done'?'is-done':''))+'</div><div class="cell-sub cell-mono">'+esc(recordId(row))+'</div></td><td>'+badge(row.archived_at?'archived':row.status)+'</td><td>'+badge(row.priority)+'</td><td>'+esc(relatedCustomerName(row))+'</td><td class="no-wrap '+(isOverdue(row)?'due-overdue':'')+'">'+esc(date(row.due_date))+(isOverdue(row)?'<div class="cell-sub due-overdue">'+esc(t('overdue'))+'</div>':'')+'</td><td>'+ownerChip(row.owner_id)+'</td>';
      if(tab==='activity')cells='<td class="cell-primary">'+recordButton(resource,row,row.subject)+'<div class="cell-sub">'+esc((row.body||'').slice(0,85))+'</div></td><td><span class="activity-type-label">'+activityTypeIcon(row.type)+esc(human(row.type))+'</span></td><td>'+esc(relatedCustomerName(row))+'</td><td>'+esc(actorName(row) || t('none'))+'</td><td class="no-wrap activity-date">'+activityDate(row)+'</td>';
      const actionLabel=t('viewRecord');
      return '<tr>'+cells+'<td class="cell-actions"><button class="icon-button" type="button" data-record="'+attr(resource)+'" data-id="'+attr(recordId(row))+'" title="'+attr(actionLabel)+'" aria-label="'+attr(actionLabel)+'">'+icon('chevron-right')+'</button></td></tr>';
    }).join('')+'</tbody></table></div>';
  }
  const countLabel=(key,values)=>t(key).replace(/\{(loaded|total|page|pages)\}/g,(_,name)=>new Intl.NumberFormat(localeCode()).format(values[name]));
  function hasStageTotals(rows,meta){return stages.every(stage=>Number.isSafeInteger(meta.stage_counts?.[stage])&&meta.stage_counts[stage]>=rows.filter(row=>row.stage===stage).length)&&stages.reduce((sum,stage)=>sum+meta.stage_counts[stage],0)===meta.total;}
  function pipelineScopeSummary(rows,meta){const total=Number(meta.total??rows.length),limit=Number(meta.limit)||25;const values={loaded:rows.length,total,page:Math.max(1,Number(meta.page)||1),pages:Math.max(1,Number(meta.pages)||Math.ceil(total/limit))};return '<div class="pipeline-scope-summary" role="status"><strong>'+esc(countLabel('pipelinePageScope',values))+'</strong>'+(state.pipelineMode==='board'?'<span>'+esc(t(hasStageTotals(rows,meta)?'pipelineStageScope':'pipelinePageOnly'))+'</span>':'')+'</div>';}
  function renderKanban(rows,meta={}) { const totals=hasStageTotals(rows,meta);return '<div class="kanban" aria-label="'+attr(t('nav.pipeline'))+'">'+stages.filter((stage)=>!state.params.get('stage')||state.params.get('stage')===stage).map((stage)=>{const deals=rows.filter((row)=>row.stage===stage),count=totals?meta.stage_counts[stage]:null;const description=countLabel(totals?'pipelineStageLoaded':'pipelineStagePageOnly',{loaded:deals.length,total:count});return '<section class="kanban-column" data-stage="'+attr(stage)+'"><div class="kanban-heading"><h2>'+esc(human(stage))+'</h2><span class="kanban-count" title="'+attr(description)+'">'+esc(new Intl.NumberFormat(localeCode()).format(deals.length))+(totals?' / '+esc(new Intl.NumberFormat(localeCode()).format(count)):'')+'</span></div><div class="kanban-cards">'+(deals.length?deals.map((row)=>'<button class="deal-card" type="button" data-record="opportunities" data-id="'+attr(recordId(row))+'"><h3>'+esc(row.title)+'</h3><p class="deal-customer">'+esc(relatedCustomerName(row))+'</p><div class="deal-amount">'+esc(money(row.amount_minor,row.currency))+'</div><div class="deal-meta"><span>'+esc(date(row.expected_close_date))+'</span><span>'+Number(row.probability || 0)+'%</span></div></button>').join(''):'<p class="kanban-empty">'+esc(t(count>0?'pipelineNotOnPage':'noStageRecords'))+'</p>')+'</div></section>';}).join('')+'</div>'; }
  function inboxResource() { const resource=state.params.get('resource');return Object.hasOwn(intakeStatuses,resource)?resource:'leads'; }
  function inboxQueues(resource) { return resource==='downloads'?['','new']:['','new','reviewing']; }
  function inboxFilters() {
    const resource=inboxResource(),queues=inboxQueues(resource),more=overviewCopy('Other statuses','其他状态'),order=overviewCopy('Received order','接收顺序');
    return '<label><span class="sr-only">'+esc(more)+'</span><select class="filter-select" data-filter="status"><option value="">'+esc(more)+'</option>'+intakeStatuses[resource].filter(status=>!queues.includes(status)).map(status=>'<option value="'+attr(status)+'">'+esc(human(status))+'</option>').join('')+'</select></label>'+
      '<label><span class="sr-only">'+esc(order)+'</span><select class="filter-select" data-filter="dir"><option value="">'+esc(overviewCopy('Newest first','最新优先'))+'</option><option value="asc">'+esc(overviewCopy('Oldest first','最早优先'))+'</option></select></label>';
  }
  function prepareIntake() {
    const resource=inboxResource(),queues=inboxQueues(resource),status=state.params.get('status')||'',query=state.params.get('q')||'';
    let workspace=page.querySelector('.intake-workspace');
    if(workspace?.dataset.resource!==resource||workspace.dataset.language!==state.lang){
      const headingActions='<span class="intake-export" data-intake-export></span>';
      const tabs='<div class="intake-tabs" role="group" aria-label="'+attr(overviewCopy('Request types','提交类型'))+'">'+Object.keys(intakeStatuses).map(key=>'<button aria-pressed="'+(key===resource)+'" type="button" data-intake="'+key+'">'+esc(t(key))+'</button>').join('')+'</div>';
      const queueBar='<div class="intake-queues" role="group" aria-label="'+attr(overviewCopy('Review queues','处理队列'))+'">'+queues.map(key=>'<button type="button" data-intake-queue="'+attr(key)+'" aria-pressed="false">'+esc(key?human(key):overviewCopy('All requests','全部请求'))+'</button>').join('')+'</div>';
      const loading='<div class="loading-state"><span class="loading-bar" aria-label="'+attr(t('loading'))+'"></span></div>';
      page.innerHTML=heading(t('nav.inbox'),t('description.inbox'),headingActions)+'<section class="intake-workspace" aria-label="'+attr(t(resource))+'" data-resource="'+attr(resource)+'" data-language="'+attr(state.lang)+'">'+tabs+'<div class="connected-record-list"><div class="intake-controls">'+queueBar+filterToolbar('inbox')+'</div><div class="data-panel intake-results" data-intake-results>'+loading+'</div></div><p class="section-note">'+esc(t('intakeNote'))+'</p></section>';
      workspace=page.querySelector('.intake-workspace');
    }
    const search=workspace.querySelector('[name=q]'),results=workspace.querySelector('[data-intake-results]');
    if(search.dataset.applied!==query){search.value=query;search.dataset.applied=query;}
    workspace.querySelectorAll('[data-intake-queue]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.intakeQueue===status)));
    workspace.querySelector('[data-filter=status]').value=queues.includes(status)?'':status;
    workspace.querySelector('[data-filter=dir]').value=state.params.get('dir')==='asc'?'asc':'';
    page.querySelector('[data-intake-export]').innerHTML=exportButton(resource);
    results.setAttribute('aria-busy','true');
    results.inert=true;
  }
  function renderIntake(result) {
    const resource=inboxResource(),rows=Array.isArray(result.data)?result.data:[],meta=result.meta||{total:rows.length},results=page.querySelector('[data-intake-results]');
    results.innerHTML=rows.length?recordDistribution(rows,'status',intakeStatuses[resource])+'<div class="overview-record-list intake-record-list" role="region" aria-label="'+attr(t(resource))+'">'+rows.map(row=>intakeRecord(row,resource)).join('')+'</div>'+pagination(meta):emptyState('noIntake','noIntakeDescription',state.params.has('status')||state.params.has('q')?'<button class="button" type="button" data-intake-reset>'+esc(t('clearFilters'))+'</button>':'');
    results.setAttribute('aria-busy','false');
    results.inert=false;
  }
  function intakePreview(row){const text=value=>typeof value==='string'?value.replace(/\s+/g,' ').trim():'',subject=text(row.subject),message=[row.message,row.application_description,row.description].map(text).find(Boolean)||'';const excerpt=value=>{const characters=Array.from(value);return esc(characters.slice(0,160).join(''))+(characters.length>160?'…':'');};return subject||message?'<div class="cell-sub intake-message-preview">'+(subject?'<span class="intake-subject">'+excerpt(subject)+'</span>':'')+(message&&message!==subject?'<span>'+excerpt(message)+'</span>':'')+'</div>':'<div class="cell-sub cell-mono">'+esc(recordId(row))+'</div>';}
  function auditSummary(row){
    if(row.action==='pool_claimed'||row.action==='pool_returned')return t(row.action==='pool_claimed'?'auditPoolClaimed':'auditPoolReturned')+' · '+t('nav.customers');
    if(state.lang==='en')return row.summary || '';
    const actions={created:'auditCreated',updated:'auditUpdated',archived:'auditArchived',restored:'auditRestored',exported:'auditExported',converted:'auditConverted',issued:'auditIssued',revision_created:'auditRevisionCreated',accepted:'auditAccepted',declined:'auditDeclined',password_reset:'auditPasswordReset','login.succeeded':'auditLoginSucceeded','login.failed':'auditLoginFailed','backup.created':'auditBackupCreated'};
    const entities={customers:'nav.customers',opportunities:'nav.pipeline',tasks:'nav.tasks',activities:'nav.activity',quotation:'nav.quotes',team:'team',authentication:'security','intake.leads':'leads','intake.rfqs':'rfqs','intake.support':'support','intake.downloads':'downloads',backup:'backup'};
    const label=actions[row.action];
    return label?t(label)+(entities[row.entity_type]?' · '+t(entities[row.entity_type]):''):(row.action || row.event_type || '');
  }
  function auditObject(row){
    if(row.entity_type!=='customers')return row.entity_id||t('none');
    if(row.entity_id==='collection')return t('auditCustomerCollection');
    return row.customer_name?.trim()||t('auditCustomerUnavailable');
  }
  function renderAudit(result) {
    const rows=Array.isArray(result.data)?result.data:[];page.innerHTML=heading(t('nav.audit'),t('description.audit'),'<button class="button" type="button" data-refresh>'+icon('refresh-cw')+' '+esc(t('refresh'))+'</button>')+'<div class="connected-record-list">'+filterToolbar('audit')+'<div class="data-panel">'+(rows.length?'<div class="table-wrap record-list-scroll" tabindex="0" role="region" aria-label="'+attr(t('nav.audit'))+'"><table><thead><tr>'+['action','actor','entity','summary','createdAt'].map((key,index)=>'<th scope="col"'+(index===0?' class="record-list-identity"':'')+'>'+esc(t(key))+'</th>').join('')+'</tr></thead><tbody>'+rows.map((row)=>'<tr><td class="cell-primary"><span class="code-label">'+esc(row.action || row.event_type)+'</span></td><td>'+esc(actorName(row) || row.source || t('none'))+'</td><td><span class="cell-mono">'+esc(auditObject(row))+'</span><div class="cell-sub">'+esc(row.entity_type==='customers'?t('nav.customers'):row.entity_type||'')+'</div></td><td>'+esc(auditSummary(row))+'</td><td class="no-wrap">'+esc(date(row.created_at,true))+'</td></tr>').join('')+'</tbody></table></div>'+pagination(result.meta||{}):emptyState('noAudit','noAuditDescription'))+'</div></div>';
  }
  async function loadSettings(loadId) {
    let teamError='';let systemError='';let system=null;if(can('archive')){try{system=unwrap(await api('system'));}catch(error){systemError=error.message;}}if(isOwner()){try{const result=await api('team');state.members=Array.isArray(result.data)?result.data:[];}catch(error){teamError=error.message;}}if(loadId!==state.loadId)return;
    page.innerHTML=heading(t('nav.settings'),t('description.settings'))+renderWorkspacePreferences()+
      '<section class="settings-grid settings-section settings-identity-compact"><div class="settings-description"><h2>'+esc(t('workspaceIdentity'))+'</h2><p>'+esc(t('workspaceIdentityDescription'))+'</p></div><dl class="settings-properties">'+property('workspaceName',system?.workspace?.name || boot.workspaceName || 'GYUTRON')+property('accessRole',t('role.'+state.principal.role))+property('tenancy',t('tenancyValue'))+property('businessTimeZone',system?.workspace?.timezone || state.timezone)+'</dl></section>'+
      '<section class="settings-grid settings-section"><div class="settings-description"><h2>'+esc(t('team'))+'</h2><p>'+esc(t('teamDescription'))+'</p></div><div>'+(isOwner()?'<div class="heading-actions team-toolbar"><button class="button button-primary" type="button" data-add-member>'+icon('plus')+esc(t('addMember'))+'</button></div>'+(teamError?'<div class="error-banner" role="alert">'+esc(teamError)+'</div>':'')+'<div class="data-panel"><div class="table-wrap"><table><thead><tr>'+['fullName','role','status','lastLogin'].map((key)=>'<th scope="col">'+esc(t(key))+'</th>').join('')+'<th scope="col"><span class="sr-only">'+esc(t('action'))+'</span></th></tr></thead><tbody><tr><td><span class="record-link">'+esc(state.principal.id==='owner'?t('ownerLabel'):state.principal.name || t('ownerLabel'))+'</span></td><td>'+esc(t('role.owner'))+'</td><td>'+badge('active',t('active'))+'</td><td>—</td><td></td></tr>'+state.members.filter((member)=>member.id!=='owner').map((member)=>'<tr><td><button class="record-link" type="button" data-edit-member="'+attr(member.id)+'">'+esc(member.name)+'</button><div class="cell-sub">'+esc(member.email)+'</div></td><td>'+esc(t('role.'+member.role))+'</td><td>'+badge(member.active?'active':'inactive',t(member.active?'active':'inactive'))+'</td><td class="no-wrap">'+esc(member.last_login_at?date(member.last_login_at,true):t('never'))+'</td><td><button class="icon-button" type="button" data-edit-member="'+attr(member.id)+'" aria-label="'+attr(t('edit'))+'">'+icon('pencil')+'</button></td></tr>').join('')+'</tbody></table></div></div>':'<div class="info-banner">'+esc(t('teamOwnerOnly'))+'</div>')+'</div></section>'+
      '<section class="settings-grid settings-section"><div class="settings-description"><h2>'+esc(t('roles'))+'</h2><p>'+esc(t('securityDescription'))+'</p></div><div class="settings-properties">'+['owner','manager','sales','viewer'].map((role)=>'<div class="property"><dt>'+esc(t('role.'+role))+'</dt><dd>'+esc(t('roleDescription.'+role))+'</dd></div>').join('')+'</div></section>'+
      (can('archive')?renderSystemSettings(system,systemError):'<section class="settings-grid settings-section"><div class="settings-description"><h2>'+esc(t('security'))+'</h2><p>'+esc(t('securityNote'))+'</p></div><dl class="settings-properties">'+property('sessionUser',state.principal.id==='owner'?t('ownerLabel'):(state.principal.email || state.principal.name || t('ownerLabel')))+property('currentRole',t('role.'+state.principal.role))+'</dl></section>')+
      (can('archive')?'<section class="settings-grid settings-section"><div class="settings-description"><h2>'+esc(t('orderIntake'))+'</h2><p>'+esc(t('orderIntakeDescription'))+'</p></div><div>'+(state.testMode?'<button type="button" class="button" data-demo-action="orders">'+esc(t('openOrderIntake'))+'</button>':'<a class="button" href="/admin/order-intents">'+esc(t('openOrderIntake'))+icon('external-link')+'</a>')+'</div></section>':'');
  }
  function renderWorkspacePreferences(){return '<section class="settings-grid settings-section settings-preferences-primary"><div class="settings-description"><h2>'+esc(t('preferences'))+'</h2><p>'+esc(t('languageDescription'))+'</p></div><div class="settings-properties"><label class="form-field">'+esc(t('settingsLanguage'))+'<select data-settings-language>'+SUPPORTED_LANGUAGES.map((lang)=>'<option value="'+lang+'"'+(state.lang===lang?' selected':'')+'>'+({en:'English',zh:'简体中文'}[lang])+'</option>').join('')+'</select></label><p class="section-note">'+esc(t('dateHint'))+'</p></div></section>';}
  function renderSystemSettings(system,error) {
    const intro='<section class="settings-grid settings-section"><div class="settings-description"><h2>'+esc(t('system'))+'</h2><p>'+esc(t('systemDescription'))+'</p></div>';
    if(!system)return intro+'<div class="error-banner" role="alert">'+esc(error || t('notAvailable'))+'</div></section>';
    const storage=system.storage || {},security=system.security || {},backup=system.backup || {};
    const connection=(value)=>state.testMode?t('connected'):t(value?'connected':'unavailable');
    const status=state.testMode?t('verified'):backup.status==='verified'?(backup.stale?t('stale'):t('verified')):backup.status==='none'?t('noBackup'):t('notYetVerified');
    return intro+'<dl class="settings-properties">'+property('releaseVersion',system.version)+property('schemaVersion',system.migration?.latest)+property('database',connection(storage.database))+property('privateFiles',connection(storage.privateFiles))+property('requestThrottle',connection(storage.requestThrottle))+'</dl></section>'+
      '<section class="settings-grid settings-section"><div class="settings-description"><h2>'+esc(t('security'))+'</h2><p>'+esc(t('securityNote'))+'</p></div><div>'+'<dl class="settings-properties">'+property('staffPasswordPolicy',String(security.staffPasswordMinLength ?? '—')+' '+t('characters'))+property('sessionDuration',String(security.sessionHours ?? '—')+' '+t('hours'))+property('idleDuration',String(security.idleHours ?? '—')+' '+t('hours'))+property('sessionExpires',date(system.session?.expiresAt,true),true)+'</dl></div></section>'+
      '<section class="settings-grid settings-section"><div class="settings-description"><h2>'+esc(t('backup'))+'</h2><p>'+esc(t('backupDescription'))+'</p></div><div><dl class="settings-properties">'+property('backupStatus',status)+property('lastBackup',date(backup.at,true))+property('backupRows',backup.totalRows===undefined?'—':new Intl.NumberFormat(localeCode()).format(backup.totalRows))+property('retention',(state.testMode||backup.retentionOk===true)?t('retentionOk'):t('needsAttention'))+'</dl>'+(isOwner()?'<div class="heading-actions backup-actions"><button class="button" type="button" data-backup-now>'+esc(t('backupNow'))+'</button></div>':'')+'</div></section>';
  }
  async function openBackupForm() {if(state.testMode){try{await api('system/backup',{method:'POST',body:{}});toast(t('backupCreated'));loadPage();}catch(error){toast(error.message,true);}return;}if(dialog.open&&!await canDiscardDialog())return;state.modal={resource:'backup',row:{}};showDialog(dialogHeader(t('backupNow'))+'<form data-backup-form><div class="dialog-body"><div data-form-error role="alert"></div><p class="section-note conversion-intro">'+esc(t('backupReauth'))+'</p><div class="form-grid">'+field('backupPassword','password','',{type:'password',required:true,wide:true,autocomplete:'current-password'})+'</div></div><div class="dialog-footer"><button class="button button-subtle" type="button" data-close-dialog>'+esc(t('cancel'))+'</button><button class="button button-primary" type="submit">'+esc(t('backupNow'))+'</button></div></form>');}
  async function createBackup(form) {const password=new FormData(form).get('password');const button=form.querySelector('[type=submit]');setFormBusy(form,true);button.textContent=t('backupRunning');try{await api('system/backup',{method:'POST',body:{password}});setFormBusy(form,false);dialog.dataset.dirty='false';dialog.close();state.modal=null;toast(t('backupCreated'));loadPage();}catch(error){setFormBusy(form,false);showFormError(form,error);button.textContent=t('backupNow');}}

  function property(label,value,wide) { return '<div class="property '+(wide?'property-wide':'')+'"><dt>'+esc(t(label))+'</dt><dd>'+esc(value || t('none'))+'</dd></div>'; }
  function showDialog(html) { dialog.dataset.recordRoute=location.hash;dialog.classList.toggle('record-workspace-dialog',['customers','opportunities'].includes(state.modal?.resource)&&!state.modal?.editing);dialog.dataset.busy='false';dialog.dataset.dirty='false';dialogContent.innerHTML=html;if(!dialog.open)dialog.showModal();const focus=dialog.querySelector('input:not([type=hidden]),select,textarea') || dialog.querySelector('button');if(focus)focus.focus(); }
  function dialogHeader(title,subtitle) { return '<div class="dialog-heading"><div><p class="eyebrow">'+esc(t('workspaceNav'))+'</p><h2 id="dialog-title">'+esc(title)+'</h2>'+(subtitle?'<p class="detail-subtitle">'+esc(subtitle)+'</p>':'')+'</div><button class="icon-button" type="button" data-close-dialog aria-label="'+attr(t('close'))+'">'+icon('x')+'</button></div>'; }
  const discardMessage=()=>t('discardPrompt');
  let confirmationResolve;
  function confirmAction(message,label) {if(confirmationDialog.open)return Promise.resolve(false);document.getElementById('confirmation-title').textContent=t('confirmAction');document.getElementById('confirmation-message').textContent=message;confirmationDialog.querySelector('[data-confirm-cancel]').textContent=t('cancel');confirmationDialog.querySelector('[data-confirm-accept]').textContent=label || (t('confirm'));confirmationDialog.showModal();confirmationDialog.querySelector('[data-confirm-cancel]').focus();return new Promise((resolve)=>{confirmationResolve=resolve;});}
  function finishConfirmation(confirmed) {confirmationDialog.close();const resolve=confirmationResolve;confirmationResolve=null;if(resolve)resolve(confirmed);}
  async function canDiscardDialog() { return dialog.dataset.dirty!=='true' || await confirmAction(discardMessage(),t('discardChanges')); }
  const busyMessage=()=>t('savingInProgress');
  const disabledControls=new WeakMap();
  function setFormBusy(form,busy) {if(busy){dialog.dataset.busy='true';const controls=Array.from((dialog.contains(form)?dialog:form).querySelectorAll('input,select,textarea,button'));disabledControls.set(form,controls.map((el)=>[el,el.disabled]));controls.forEach((el)=>{el.disabled=true;});}else{for(const [el,disabled] of disabledControls.get(form)||[])if(el.isConnected)el.disabled=disabled;disabledControls.delete(form);if(form.isConnected)dialog.dataset.busy='false';}}
  async function closeRecordDialog() {if(dialog.dataset.busy==='true')return toast(busyMessage());if(await canDiscardDialog()){dialog.dataset.dirty='false';dialog.close();state.modal=null;}}
  async function openRecord(resource,id,fromRoute,quickEdit=false) {
    if(dialog.open&&dialog.dataset.busy==='true')return toast(busyMessage());
    if(dialog.open&&!await canDiscardDialog())return;
    if(!fromRoute&&!quickEdit){const params=new URLSearchParams(state.params);params.set('record',id);params.set('record_type',resource);history.replaceState(null,'','#'+state.tab+'?'+params);state.renderedHash=location.hash;state.params=params;}
    state.modal={resource,id,row:null};const context=state.modal;showDialog(dialogHeader(t('details'),id)+'<div class="loading-state"><span class="loading-bar"></span></div>');
    try{const result=await api(resource+'/'+encodeURIComponent(id));if(!dialog.open||state.modal!==context)return;const row=unwrap(result);context.row=row;if(quickEdit&&resource==='customers'&&can('write')&&!row.archived_at)return openForm(resource,row);renderDetail(resource,row);}catch(error){if(!dialog.open||state.modal!==context)return;showDialog(dialogHeader(t('details'),id)+'<div class="dialog-body"><div class="error-banner" role="alert">'+esc(error.message)+'</div></div>');}
  }
  const replyLabel=(en,zh)=>state.lang==='zh'?zh:en;
  function supportReply(row) {
    const email=String(row.email||'').trim();
    const id=String(recordId(row));
    const validator=document.createElement('input');
    validator.type='email';validator.value=email;
    if(!email||email.length>320||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||/[\s,;<>]/.test(email)||!validator.validity.valid||!/^[A-Za-z0-9._-]{1,140}$/.test(id))return null;
    const chinese=String(row.locale||state.lang).split(/[-_]/)[0].toLowerCase()==='zh';
    const subject=chinese?'GYUTRON 技术支持 · '+id:'GYUTRON support · '+id;
    const body=chinese?'您好，\r\n\r\n关于您的 GYUTRON 技术支持请求 '+id+'，我们正在跟进。':'Hello,\r\n\r\nI am following up on your GYUTRON support request '+id+'.';
    return {email,subject,body};
  }
  function supportReplyActions(row) {
    if(!can('write'))return '';
    const draft=supportReply(row);
    if(!draft)return '<p class="section-note">'+replyLabel('A valid reply address and request ID are needed to draft an email.','撰写邮件需要有效的回复邮箱与请求编号。')+'</p>';
    const label=replyLabel('Draft reply','撰写邮件');
    let action;
    if(state.testMode){
      action='<button type="button" class="button button-small" data-support-preview aria-expanded="false" aria-controls="support-reply-preview">'+icon('mail')+' '+label+'</button>';
    }else{
      const [local,domain]=draft.email.split('@');
      const href='mailto:'+encodeURIComponent(local)+'@'+encodeURIComponent(domain)+'?subject='+encodeURIComponent(draft.subject)+'&body='+encodeURIComponent(draft.body);
      action='<a class="button button-small" data-support-mail href="'+attr(href)+'">'+icon('mail')+' '+label+'</a>';
    }
    return '<div class="heading-actions dialog-related">'+action+'<button type="button" class="button button-small" data-support-copy="email">'+icon('copy')+' '+replyLabel('Copy email address','复制邮箱')+'</button></div>';
  }
  function toggleSupportPreview(button,draft) {
    const panel=dialog.querySelector('#support-reply-preview');
    if(!panel)return;
    const open=panel.hidden;
    button.setAttribute('aria-expanded',String(open));
    if(open&&!panel.hasChildNodes()){
      panel.innerHTML='<h3>'+replyLabel('Email draft','邮件草稿')+'</h3><dl class="detail-grid">'+property(replyLabel('To','收件人'),draft.email)+property(replyLabel('Subject','主题'),draft.subject)+'</dl><label class="form-field">'+replyLabel('Message','正文')+'<textarea rows="4" data-support-body>'+esc(draft.body)+'</textarea></label><p class="section-note">'+replyLabel('Copy this draft to continue in your mail app.','复制草稿后，可在邮件应用中继续编辑。')+'</p><button class="button button-small" type="button" data-support-copy="draft">'+icon('copy')+' '+replyLabel('Copy draft','复制草稿')+'</button>';
    }
    panel.hidden=!open;
    if(open)panel.querySelector('textarea').focus();else button.focus();
  }
  async function copySupportReply(kind,draft) {
    let value=draft.email;
    if(kind==='draft'){
      const body=dialog.querySelector('[data-support-body]');
      if(!body||!state.testMode)return;
      value=replyLabel('To: ','收件人：')+draft.email+'\n'+replyLabel('Subject: ','主题：')+draft.subject+'\n\n'+body.value;
    }
    try{await navigator.clipboard.writeText(value);toast(kind==='draft'?replyLabel('Draft copied.','草稿已复制。'):replyLabel('Email address copied.','邮箱已复制。'));}
    catch{toast(replyLabel('Clipboard unavailable. Select the text and copy it manually.','剪贴板不可用，请选中文字并手动复制。'),true);}
  }
  function renderDetail(resource,row) {
    const intake=resource.startsWith('intake/');const activity=resource==='activities';const archived=Boolean(row.archived_at);const title=resource==='customers'?customerDisplayName(row):row.name || row.title || row.subject || row.company || row.email || recordId(row);
    let fields=resource==='customers'?['contact_name','email','phone','country','industry','website','status','owner_id','customer_stage','purchase_intent','annual_purchase_band','purchase_category','customer_source',...(row.in_pool?['pool_entered_at']:[]),'created_at','updated_at']:resource==='opportunities'?['customer_name','stage','amount_minor','probability','expected_close_date','owner_id','created_at','updated_at']:resource==='tasks'?['customer_name','opportunity_id','status','priority','due_date','owner_id','created_at','updated_at']:resource==='activities'?['type','customer_name','opportunity_id','actor_name','occurred_at','created_at']:Object.keys(row).filter((key)=>!['id','public_id','internal_note','message','application_description','user_agent','ip_hash','idempotency_key_hash','request_fingerprint','version','conversion'].includes(key));
    if(resource==='customers'&&(Number(row.contacts_count)>0||row.primary_contact_name))fields=fields.filter(key=>!['contact_name','email','phone'].includes(key));
    if(resource==='intake/support'){
      const core=['name','company','email','product_model','serial_number','issue_type','status','created_at','updated_at'];
      const source=['source_page','locale','utm_source','utm_medium','utm_campaign','ip_country'];
      fields=[...core,...source.filter(key=>row[key])];
    }
    const details=fields.map((key)=>{let value=row[key];if(key==='customer_name')value=relatedCustomerName(row);if(key==='owner_id')value=owner(value);if(key==='actor_name')value=actorName(row);if(key==='amount_minor')value=money(value,row.currency);if(key==='probability')value=String(value || 0)+'%';if(/(_at|_date)$/.test(key))value=date(value,key.endsWith('_at'));if(['status','stage','priority','type','issue_type','access_type'].includes(key))value=human(value);if(Object.hasOwn(customerOptionValues,key))value=customerChoice(key,value??(key==='purchase_intent'?0:'unset'));const title=labels[key]||key.replace(/_/g,' ');const field=['country','ip_country'].includes(key)?'<div class="property "><dt>'+esc(t(title))+'</dt><dd>'+countryLabel(value)+'</dd></div>':property(title,value);return field.replace('<div class=','<div data-detail-field="'+attr(key)+'" class=');}).join('');
    const notes=row.notes || row.description || row.body || row.message || row.application_description || row.internal_note;
    let actions='';if(intake&&can('write')&&!row.conversion)actions+='<button class="button" type="button" data-convert-intake>'+esc(t('convertToCrm'))+'</button>';if(can('write')&&!activity&&!archived)actions+='<button class="button button-primary" type="button" data-edit-current>'+esc(t('edit'))+'</button>';if(can('archive')&&!intake&&!activity)actions+='<button class="button '+(archived?'':'button-danger')+'" type="button" '+(archived?'data-restore-current':'data-archive-current')+'>'+esc(t(archived?'restore':'archive'))+'</button>';
    const quoteLinks=['customers','opportunities'].includes(resource)?'<div class="heading-actions dialog-related"><button class="button button-small" type="button" data-view-quotes data-customer="'+attr(resource==='customers'?recordId(row):row.customer_id || '')+'"'+(resource==='opportunities'?' data-opportunity="'+attr(recordId(row))+'"':'')+'>'+esc(t('viewQuotations'))+'</button>'+(resource==='opportunities'&&can('write')?'<button class="button button-small" type="button" data-create-quote data-customer="'+attr(row.customer_id || '')+'" data-opportunity="'+attr(recordId(row))+'">'+icon('plus')+' '+esc(t('createQuotation'))+'</button>':'')+'</div>':'';
    const relatedActions=!intake&&!activity&&!archived&&can('write')?'<div class="heading-actions dialog-related">'+(resource==='customers'?'<button class="button button-small" type="button" data-create="opportunities" data-customer="'+attr(recordId(row))+'">'+icon('plus')+' '+esc(t('addOpportunity'))+'</button>':'')+'<button class="button button-small" type="button" data-create="tasks"'+(resource==='customers'?' data-customer="'+attr(recordId(row))+'"':' data-customer="'+attr(row.customer_id||'')+'" data-opportunity="'+attr(resource==='opportunities'?recordId(row):row.opportunity_id||'')+'"')+'>'+icon('plus')+' '+esc(t('addTask'))+'</button><button class="button button-small" type="button" data-create="activities"'+(resource==='customers'?' data-customer="'+attr(recordId(row))+'"':' data-customer="'+attr(row.customer_id||'')+'" data-opportunity="'+attr(resource==='opportunities'?recordId(row):row.opportunity_id||'')+'"')+'>'+icon('plus')+' '+esc(t('addNote'))+'</button></div>':'';
    const requestQuote=resource==='intake/rfqs'&&row.conversion?.customer_id&&row.status!=='spam'&&can('write')
      ?'<button class="button button-primary button-small" type="button" data-create-quote data-rfq="'+attr(recordId(row))+'">'+icon('plus')+' '+esc(t('createQuotation'))+'</button>':'';
    const conversion=row.conversion?'<div class="info-banner"><p>'+esc(t('intakeLinked'))+'</p><div class="heading-actions conversion-links"><button class="button button-small" type="button" data-record="customers" data-id="'+attr(row.conversion.customer_id)+'">'+esc(t('customer'))+icon('chevron-right')+'</button>'+(row.conversion.opportunity_id?'<button class="button button-small" type="button" data-record="opportunities" data-id="'+attr(row.conversion.opportunity_id)+'">'+esc(t('opportunity'))+icon('chevron-right')+'</button>':'')+requestQuote+'</div></div>':'';
    showDialog(dialogHeader(title,resource==='customers'?'':recordId(row))+'<div class="dialog-body"><div data-detail-error role="alert"></div>'+ (archived?'<div class="info-banner">'+esc(t('archivedHint'))+'</div>':'')+conversion+'<div class="record-actionbar">'+quoteLinks+relatedActions+(resource==='intake/support'?supportReplyActions(row):'')+'</div>'+(resource==='intake/support'&&state.testMode&&can('write')?'<section id="support-reply-preview" class="detail-notes" hidden></section>':'')+'<dl class="detail-grid">'+details+'</dl>'+(notes?'<div class="detail-notes"><h3>'+esc(t(activity?'body':intake?'message':'notes'))+'</h3><p>'+esc(notes)+'</p></div>':'')+(!intake&&!activity?'<section class="detail-activities"><h3>'+esc(t('history'))+'</h3><div id="detail-history"><p class="section-note">'+esc(t('loading'))+'</p></div></section>':'')+'</div><div class="dialog-footer"><button class="button button-subtle" type="button" data-close-dialog>'+esc(t('close'))+'</button><div class="footer-right">'+actions+'</div></div>');
    if(!intake&&!activity)loadHistory(resource,row);
    if(['customers','opportunities','tasks'].includes(resource)){const context=state.modal;getCrmController().then(controller=>{if(dialog.open&&state.modal===context)controller.decorateRecord({resource,row,dialog,context});}).catch(error=>toast(error.message,true));}
  }
  async function loadHistory(resource,row) {
    const context=state.modal;
    try{const params=new URLSearchParams({limit:'10'});params.set(resource==='customers'?'customer_id':'opportunity_id',resource==='tasks'?(row.opportunity_id||'__none__'):recordId(row));if(resource==='tasks'&&!row.opportunity_id&&row.customer_id){params.delete('opportunity_id');params.set('customer_id',row.customer_id);}const result=await api('activities?'+params);const target=document.getElementById('detail-history');if(!target||!dialog.open||state.modal!==context)return;target.innerHTML=result.data && result.data.length?'<div class="list-stack list-stack-plain">'+result.data.map(activityItem).join('')+'</div>':'<p class="section-note">'+esc(t('noHistory'))+'</p>';}catch(error){if(!dialog.open||state.modal!==context)return;const target=document.getElementById('detail-history');if(target)target.innerHTML='<p class="section-note">'+esc(error.message)+'</p>';}
  }
  const field=(label,name,value,options)=>{
    const settings=options || {};const id='record-field-'+name;const helpId=id+'-help';let input='';
    const shared=' id="'+attr(id)+'" name="'+attr(name)+'" aria-label="'+attr(t(label))+'"'+(settings.required?' required':'')+(settings.help?' aria-describedby="'+attr(helpId)+'"':'');
    if(settings.select)input='<select'+shared+'>'+settings.select.map((option)=>{const pair=Array.isArray(option)?option:[option,human(option)];return '<option value="'+attr(pair[0])+'"'+(String(value??'')===String(pair[0])?' selected':'')+'>'+esc(pair[1])+'</option>';}).join('')+'</select>';
    else if(settings.textarea)input='<textarea'+shared+' maxlength="'+(settings.max||10000)+'" rows="'+(settings.rows||4)+'">'+esc(value||'')+'</textarea>';
    else input='<input'+shared+' type="'+attr(settings.type||'text')+'" value="'+attr(value??'')+'"'+(settings.min!==undefined?' min="'+attr(settings.min)+'"':'')+(settings.max!==undefined?' max="'+attr(settings.max)+'"':'')+(settings.step?' step="'+attr(settings.step)+'"':'')+(settings.maxLength?' maxlength="'+attr(settings.maxLength)+'"':'')+(settings.autocomplete?' autocomplete="'+attr(settings.autocomplete)+'"':'')+'>';
    return '<div class="form-field '+(settings.wide?'form-field-wide':'')+'"><label for="'+attr(id)+'">'+esc(t(label))+(settings.required?' <span class="required" aria-hidden="true">*</span>':'')+'</label>'+input+(settings.help?'<small class="form-help" id="'+attr(helpId)+'">'+esc(t(settings.help))+'</small>':'')+'</div>';
  };
  async function ensureOptions() { const jobs=[];if(!state.customers.length)jobs.push(api('customers?limit=100').then((result)=>{state.customers=Array.isArray(result.data)?result.data:[];}));if(!state.assignees.length)jobs.push(api('assignees').then((result)=>{state.assignees=Array.isArray(result.data)?result.data:[];}));await Promise.all(jobs); }
  function customerOptions(value) { const result=[['',t('chooseCustomer')]].concat(state.customers.map((row)=>[recordId(row),row.name]));if(value&&!result.some((x)=>x[0]===value))result.push([value,t('customer')]);return result; }
  function ownerOptions(value) { const options=[['owner',t('ownerLabel')]].concat(state.assignees.filter((member)=>member.id!=='owner').map((member)=>[member.id,member.name]));if(value&&!options.some((x)=>x[0]===value))options.push([value,value]);if(state.principal.id&&state.principal.id!=='owner'&&!options.some((x)=>x[0]===state.principal.id))options.push([state.principal.id,state.principal.name || state.principal.id]);return options; }
  function relationField(label,name,value,resource,required,wide) {const rows=resource==='customers'?state.customers:state.opportunities;const options=[['',resource==='customers'?t('chooseCustomer'):t('noOpportunity')]].concat(rows.map((row)=>[recordId(row),row.name || row.title]));if(value&&!options.some((option)=>option[0]===value))options.push([value,resource==='customers'?t('customer'):value]);return '<div class="form-field '+(wide?'form-field-wide':'')+'"><span>'+esc(t(label))+(required?' <span class="required" aria-hidden="true">*</span>':'')+'</span><input type="search" data-relation-search="'+attr(resource)+'" data-relation-target="'+attr(name)+'" aria-label="'+attr(t('search')+' '+t(label))+'" placeholder="'+attr(t('search')+' '+t(label)+'…')+'" autocomplete="off"><select aria-label="'+attr(t(label))+'" name="'+attr(name)+'"'+(required?' required':'')+'>'+options.map(([id,title])=>'<option value="'+attr(id)+'"'+(String(value||'')===String(id)?' selected':'')+'>'+esc(title)+'</option>').join('')+'</select></div>'; }
  const opportunityLoads=new WeakMap();
  async function refreshOpportunityOptions(form,customerId) {
    const opportunity=form.querySelector('[name=opportunity_id]');if(!opportunity)return;
    const context=state.modal;const load={};opportunityLoads.set(form,load);form.dataset.relationLoading='true';
    opportunity.disabled=true;const search=opportunity.parentElement.querySelector('[data-relation-search]');if(search)search.disabled=true;
    form.querySelectorAll('[type=submit]').forEach((button)=>{button.disabled=true;});
    const current=()=>form.isConnected&&dialog.open&&state.modal===context&&opportunityLoads.get(form)===load&&(form.querySelector('[name=customer_id]')?.value||'')===customerId;
    try{const result=await api('opportunities?limit=100'+(customerId?'&customer_id='+encodeURIComponent(customerId):''));if(!current())return;state.opportunities=result.data||[];
      const selected=opportunity.value;const selectedTitle=opportunity.selectedOptions[0]?.textContent||selected;
      const options=[['',t('noOpportunity')]].concat(state.opportunities.map((row)=>[recordId(row),row.title]));if(selected&&!options.some((option)=>option[0]===selected))options.push([selected,selectedTitle]);
      opportunity.innerHTML=options.map(([id,title])=>'<option value="'+attr(id)+'"'+(id===selected?' selected':'')+'>'+esc(title)+'</option>').join('');
    }catch(error){if(current())toast(error.message,true);}finally{if(current()){delete form.dataset.relationLoading;opportunity.disabled=false;if(search)search.disabled=false;form.querySelectorAll('[type=submit]').forEach((button)=>{button.disabled=false;});}}
  }
  async function openForm(resource,row,context) {
    if(dialog.open&&dialog.dataset.busy==='true')return toast(busyMessage());
    if(dialog.open&&!await canDiscardDialog())return;
    if(!can('write'))return toast(t('readOnly'),true);const existing=row||{};const options=context||{};const isEdit=Boolean(row);state.modal={resource,id:recordId(existing),row:existing,editing:true};const formContext=state.modal;showDialog(dialogHeader(t(isEdit?'edit':Object.values(schema).find((x)=>x.resource===resource)?.title || 'create'))+'<div class="loading-state"><span class="loading-bar"></span></div>');
    try{await ensureOptions();if(!dialog.open||state.modal!==formContext)return;let fields='';const customerId=existing.customer_id || options.customer || '';const opportunityId=existing.opportunity_id || options.opportunity || '';
      if(resource==='customers')fields=field('customerName','name',existing.name,{required:true,wide:true,maxLength:200})+field('contactName','contact_name',existing.contact_name,{maxLength:200})+field('email','email',existing.email,{type:'email',maxLength:320})+field('phone','phone',existing.phone,{type:'tel',maxLength:60})+field('country','country',existing.country,{maxLength:100})+field('industry','industry',existing.industry,{maxLength:150})+field('website','website',existing.website,{type:'url',maxLength:300})+field('status','status',existing.status || 'prospect',{select:['prospect','active','inactive']})+field('owner','owner_id',existing.owner_id || state.principal.id,{select:ownerOptions(existing.owner_id)})+
       field('customerStage','customer_stage',existing.customer_stage||'unset',{select:customerChoices('customer_stage')})+
       field('customerIntent','purchase_intent',existing.purchase_intent??0,{select:customerChoices('purchase_intent')})+
       field('customerAnnualPurchase','annual_purchase_band',existing.annual_purchase_band||'unset',{select:customerChoices('annual_purchase_band')})+
       field('customerPurchaseCategory','purchase_category',existing.purchase_category,{maxLength:150})+
       field('customerSource','customer_source',existing.customer_source,{maxLength:150})+
       field('notes','notes',existing.notes,{textarea:true,wide:true,max:10000});
      if(resource==='opportunities')fields=field('title','title',existing.title,{required:true,wide:true,maxLength:200})+field('customer','customer_id',customerId,{select:customerOptions(customerId),required:true,wide:true})+field('stage','stage',existing.stage || 'qualification',{select:stages})+field('owner','owner_id',existing.owner_id || state.principal.id,{select:ownerOptions(existing.owner_id)})+field('amount','amount',existing.amount_minor!==undefined?Number(existing.amount_minor)/Math.pow(10,minorDigits(existing.currency)):'',{type:'number',min:0,step:'0.01',help:'amountHelp'})+field('currency','currency',existing.currency || 'USD',{select:['USD','EUR','CNY','JPY','GBP','SGD'].map((value)=>[value,value])})+field('probability','probability',existing.probability??10,{type:'number',min:0,max:100,step:'1'})+field('expectedClose','expected_close_date',existing.expected_close_date,{type:'date'})+field('notes','notes',existing.notes,{textarea:true,wide:true,max:10000});
      if(resource==='tasks')fields=field('title','title',existing.title,{required:true,wide:true,maxLength:200})+field('status','status',existing.status || 'open',{select:['open','in_progress','done']})+field('priority','priority',existing.priority || 'normal',{select:['low','normal','high','urgent']})+field('dueDate','due_date',existing.due_date,{type:'date'})+field('owner','owner_id',existing.owner_id || state.principal.id,{select:ownerOptions(existing.owner_id)})+field('customer','customer_id',customerId,{select:customerOptions(customerId)})+field('opportunity','opportunity_id',opportunityId,{maxLength:100,help:'linkedRecordHelp'})+field('description','description',existing.description,{textarea:true,wide:true,max:10000});
      if(resource==='activities')fields=field('subject','subject',existing.subject,{required:true,wide:true,maxLength:200})+field('type','type',existing.type || 'note',{select:['note','call','email','meeting']})+field('occurredAt','occurred_at',toLocalDateTime(existing.occurred_at || new Date().toISOString()),{type:'datetime-local'})+field('customer','customer_id',customerId,{select:customerOptions(customerId)})+field('opportunity','opportunity_id',opportunityId,{maxLength:100,help:'linkedRecordHelp'})+field('body','body',existing.body,{textarea:true,wide:true,max:10000});
      if(resource.startsWith('intake/'))fields=field('status','status',existing.status,{select:intakeStatuses[resource.split('/')[1]],wide:true})+(resource==='intake/downloads'?field(t('accessType'),'access_type',existing.access_type,{select:[['public',t('publicAccess')],['gated',t('gatedAccess')],['manual_review',t('manualReview')]],wide:true}):'')+field('internalNote','internal_note',existing.internal_note,{textarea:true,wide:true,max:10000});
      const title=isEdit?t('edit')+' · '+(resource==='customers'?customerDisplayName(existing):existing.name||existing.title||existing.company||existing.email||recordId(existing)):t(Object.values(schema).find((x)=>x.resource===resource)?.title || 'create');
      showDialog(dialogHeader(title,isEdit&&resource!=='customers'?recordId(existing):'')+'<form data-record-form="'+attr(resource)+'"><div class="dialog-body"><div data-form-error role="alert"></div>'+(resource==='opportunities'&&!state.customers.length?'<div class="info-banner">'+esc(t('customerBeforeOpportunity'))+' <button class="button button-small" type="button" data-create="customers">'+esc(t('newCustomer'))+'</button></div>':'')+'<div class="form-grid">'+fields+'</div></div><div class="dialog-footer"><button class="button button-subtle" type="button" data-close-dialog>'+esc(t('cancel'))+'</button><button class="button button-primary" type="submit">'+esc(t(isEdit?'save':'create'))+'</button></div></form>');
      const customerField=dialog.querySelector('[name=customer_id]');if(customerField)customerField.closest('.form-field').outerHTML=relationField('customer','customer_id',customerId,'customers',resource==='opportunities',resource==='opportunities');
      const opportunityField=dialog.querySelector('[name=opportunity_id]');if(opportunityField)opportunityField.closest('.form-field').outerHTML=relationField('opportunity','opportunity_id',opportunityId,'opportunities',false,false);
      if(opportunityField)refreshOpportunityOptions(dialog.querySelector('[data-record-form]'),customerId);
      if(state.principal.role==='sales'){const ownerField=dialog.querySelector('[name=owner_id]');if(ownerField)ownerField.disabled=true;}
      const currencyField=dialog.querySelector('[name=currency]');if(currencyField){const amountField=dialog.querySelector('[name=amount]');if(amountField)amountField.step=minorDigits(currencyField.value)===0?'1':'0.01';}
    }catch(error){if(!dialog.open||state.modal!==formContext)return;showDialog(dialogHeader(t('errorTitle'))+'<div class="dialog-body"><div class="error-banner">'+esc(error.message)+'</div></div>');}
  }
  function toLocalDateTime(value) { const parsed=new Date(value);if(Number.isNaN(parsed.valueOf()))return '';return new Date(parsed.valueOf()-parsed.getTimezoneOffset()*60000).toISOString().slice(0,16); }
  async function saveRecord(form) {
    if(form.dataset.relationLoading==='true')return toast(t('loading'));
    const resource=form.dataset.recordForm;const values=Object.fromEntries(new FormData(form));const row=state.modal && state.modal.row;const isEdit=Boolean(row && recordId(row));setFormBusy(form,true);const errorArea=form.querySelector('[data-form-error]');errorArea.innerHTML='';
    try{if(resource==='opportunities'){const digits=minorDigits(values.currency);const amount=values.amount || '0';const parts=amount.split('.');if(parts[1]&&parts[1].length>digits)throw new Error(t('currencyDecimals'));values.amount_minor=Math.round(Number(amount)*Math.pow(10,digits));if(!Number.isSafeInteger(values.amount_minor))throw new Error(t('amountTooLarge'));delete values.amount;values.probability=Number(values.probability);}
      if(resource==='customers')values.purchase_intent=Number(values.purchase_intent);
      if(resource==='activities'&&values.occurred_at)values.occurred_at=new Date(values.occurred_at).toISOString();
      Object.keys(values).forEach((key)=>{if(values[key]===''&&!['notes','description','body','internal_note'].includes(key))values[key]=null;});
      if(isEdit){if(resource.startsWith('intake/'))values.updated_at=row.updated_at;else values.version=row.version;}
      const result=await api(resource+(isEdit?'/'+encodeURIComponent(recordId(row)):''),{method:isEdit?'PATCH':'POST',body:values});
      setFormBusy(form,false);dialog.dataset.dirty='false';dialog.close();state.modal=null;toast(t(resource==='activities'?'activityLogged':isEdit?'saved':'created'));state.customers=[];await loadPage();
    }catch(error){setFormBusy(form,false);showFormError(form,error);}
  }
  let fieldErrorSequence=0;
  function showFormError(form,error) {
    form.querySelectorAll('[aria-invalid]').forEach((input)=>{const oldId=input.dataset.fieldErrorId;if(oldId){const descriptions=(input.getAttribute('aria-describedby')||'').split(/\s+/).filter(id=>id&&id!==oldId);if(descriptions.length)input.setAttribute('aria-describedby',descriptions.join(' '));else input.removeAttribute('aria-describedby');delete input.dataset.fieldErrorId;}input.removeAttribute('aria-invalid');input.removeAttribute('aria-errormessage');});form.querySelectorAll('.field-error').forEach((el)=>el.remove());form.querySelector('[data-form-error]').innerHTML='<div class="error-banner">'+esc(error.message)+'</div>';let first;
    for(const [key,message] of Object.entries(error.fields || {})){const input=form.elements.namedItem(key==='amount_minor'?'amount':key);if(input&&input.setAttribute){const hint=document.createElement('small'),errorId='workspace-field-error-'+(++fieldErrorSequence);hint.setAttribute('id',errorId);hint.className='field-error';hint.textContent=message;input.setAttribute('aria-invalid','true');input.setAttribute('aria-errormessage',errorId);input.setAttribute('aria-describedby',[(input.getAttribute('aria-describedby')||'').trim(),errorId].filter(Boolean).join(' '));input.dataset.fieldErrorId=errorId;input.parentElement.appendChild(hint);if(!first)first=input;}}if(first)first.focus();
  }
  async function openConversionForm() {const current=state.modal;if(!current||!current.resource.startsWith('intake/'))return;const row=current.row;try{await ensureOptions();if(!dialog.open||state.modal!==current)return;const createOpportunity=current.resource==='intake/rfqs';showDialog(dialogHeader(t('convertToCrm'),recordId(row))+'<form data-conversion-form><div class="dialog-body"><div data-form-error role="alert"></div><p class="section-note conversion-intro">'+esc(t('convertDescription'))+'</p><div class="form-grid">'+field('customer','customer_id','',{select:[['',t('createNewCustomer')]].concat(state.customers.map((customer)=>[recordId(customer),customer.name])),wide:true})+'<label class="inline-boolean form-field-wide"><input type="checkbox" name="create_opportunity"'+(createOpportunity?' checked':'')+'>'+esc(t('addOpportunity'))+'</label>'+field('title','title',(row.company || row.name || row.email || '')+' — '+(row.product_category || row.product_interest || row.product_model || 'Opportunity'),{wide:true,maxLength:200})+field('amount','amount','0',{type:'number',min:0,step:'0.01'})+field('currency','currency','USD',{select:['USD','EUR','CNY','JPY','GBP','SGD'].map((value)=>[value,value])})+field('expectedClose','expected_close_date','',{type:'date',wide:true})+'</div></div><div class="dialog-footer"><button class="button button-subtle" type="button" data-close-dialog>'+esc(t('cancel'))+'</button><button class="button button-primary" type="submit">'+esc(t('convertToCrm'))+'</button></div></form>');const customerField=dialog.querySelector('[name=customer_id]');customerField.closest('.form-field').outerHTML=relationField('customer','customer_id','','customers',false,true);dialog.querySelector('[name=customer_id] option').textContent=t('createNewCustomer');}catch(error){toast(error.message,true);} }
  async function saveConversion(form) {const current=state.modal;const values=Object.fromEntries(new FormData(form));setFormBusy(form,true);try{const payload={create_opportunity:values.create_opportunity==='on'};if(values.customer_id)payload.customer_id=values.customer_id;if(payload.create_opportunity){payload.title=values.title;payload.currency=values.currency;const digits=minorDigits(values.currency);if((values.amount.split('.')[1]||'').length>digits)throw new Error(t('correctDecimals'));payload.amount_minor=Math.round(Number(values.amount || 0)*Math.pow(10,digits));if(values.expected_close_date)payload.expected_close_date=values.expected_close_date;}await api(current.resource+'/'+encodeURIComponent(current.id)+'/convert',{method:'POST',body:payload});toast(t('created'));state.customers=[];setFormBusy(form,false);dialog.dataset.dirty='false';await openRecord(current.resource,current.id);loadPage();}catch(error){setFormBusy(form,false);showFormError(form,error);} }
  async function archiveCurrent(restore) {
    const current=state.modal;if(!current||current.busy||!can('archive'))return;
    if(!await confirmAction(t(restore?'restoreConfirm':'archiveConfirm'),t(restore?'restore':'archive')))return;
    current.busy=true;dialog.dataset.busy='true';const buttons=Array.from(dialog.querySelectorAll('button'));buttons.forEach((button)=>{button.disabled=true;});
    try{await api(current.resource+'/'+encodeURIComponent(current.id)+(restore?'/restore':''),{method:restore?'POST':'DELETE',body:{version:current.row.version}});dialog.dataset.busy='false';dialog.close();state.modal=null;toast(t(restore?'restored':'archiveDone'));state.customers=[];loadPage();}
    catch(error){current.busy=false;dialog.dataset.busy='false';buttons.forEach((button)=>{button.disabled=false;});const errorArea=dialog.querySelector('[data-detail-error]');if(errorArea){errorArea.innerHTML='<div class="error-banner">'+esc(error.message)+'</div>';dialog.scrollTop=0;}else toast(error.message,true);}
  }

  function openMemberForm(member) {
    const row=member || {};state.modal={resource:'team',id:row.id || '',row};
    const fields=field('fullName','name',row.name,{required:true,wide:true,maxLength:200})+field('email','email',row.email,{required:true,type:'email',maxLength:320,wide:true})+field('role','role',row.role || 'sales',{select:['manager','sales','viewer'].map((role)=>[role,t('role.'+role)])})+(member?field('status','active',row.active?'true':'false',{select:[['true',t('active')],['false',t('inactive')]],help:'teamActiveHelp'}):field('password','password','',{type:'password',required:true,wide:true,autocomplete:'new-password',help:'passwordHelp'}));
    showDialog(dialogHeader(t(member?'edit':'addMember'),row.email || '')+'<form data-member-form><div class="dialog-body"><div data-form-error role="alert"></div><div class="form-grid">'+fields+'</div></div><div class="dialog-footer">'+(member?'<button class="button button-subtle" type="button" data-reset-member="'+attr(row.id)+'">'+esc(t('resetPassword'))+'</button>':'<button class="button button-subtle" type="button" data-close-dialog>'+esc(t('cancel'))+'</button>')+'<button class="button button-primary" type="submit">'+esc(t(member?'save':'addMember'))+'</button></div></form>');
    if(member){const email=dialog.querySelector('[name=email]');email.readOnly=true;email.classList.add('readonly-field');}else{dialog.querySelector('[name=password]').minLength=12;}
  }
  async function saveMember(form) { const values=Object.fromEntries(new FormData(form));const member=state.modal.row;const edit=Boolean(member.id);setFormBusy(form,true);try{if(edit){delete values.email;values.active=values.active==='true';values.version=member.version;}const result=await api('team'+(edit?'/'+encodeURIComponent(member.id):''),{method:edit?'PATCH':'POST',body:values});setFormBusy(form,false);dialog.dataset.dirty='false';dialog.close();state.modal=null;toast(t(edit?'memberSaved':'memberCreated'));loadPage();}catch(error){setFormBusy(form,false);showFormError(form,error);} }
  async function openPasswordForm(id) { if(dialog.open&&!await canDiscardDialog())return;const member=state.members.find((row)=>row.id===id);if(!member)return;state.modal={resource:'team',id,row:member};showDialog(dialogHeader(t('resetPassword'),member.email)+'<form data-password-form><div class="dialog-body"><div data-form-error role="alert"></div><div class="form-grid">'+field('newPassword','password','',{type:'password',required:true,wide:true,autocomplete:'new-password',help:'passwordHelp'})+field('passwordConfirm','confirm','',{type:'password',required:true,wide:true,autocomplete:'new-password'})+'</div></div><div class="dialog-footer"><button class="button button-subtle" type="button" data-close-dialog>'+esc(t('cancel'))+'</button><button class="button button-primary" type="submit">'+esc(t('resetPassword'))+'</button></div></form>');dialog.querySelectorAll('input').forEach((input)=>{input.minLength=12;}); }
  async function savePassword(form) { const values=Object.fromEntries(new FormData(form));setFormBusy(form,true);try{if(values.password!==values.confirm)throw new Error(t('passwordsMatch'));await api('team/'+encodeURIComponent(state.modal.id)+'/password',{method:'POST',body:{version:state.modal.row.version,password:values.password}});setFormBusy(form,false);dialog.dataset.dirty='false';dialog.close();state.modal=null;toast(t('passwordReset'));loadPage();}catch(error){setFormBusy(form,false);showFormError(form,error);} }
  const mobileMedia=window.matchMedia('(max-width:1024px)');
  function closeSidebar() { const sidebar=document.getElementById('workspace-sidebar');const wasOpen=sidebar.classList.contains('is-open');sidebar.classList.remove('is-open');sidebar.inert=mobileMedia.matches;sidebar.removeAttribute('role');sidebar.removeAttribute('aria-modal');document.querySelector('.workspace-content').inert=false;document.getElementById('sidebar-overlay').hidden=true;document.getElementById('mobile-nav-toggle').setAttribute('aria-expanded','false');if(wasOpen)document.getElementById('mobile-nav-toggle').focus(); }
  async function setLanguage(value) { if(!SUPPORTED_LANGUAGES.includes(value))return;if(quotesController&&(quotesController.hasUnsavedChanges()||quotesController.isBusy())){if(!await quotesController.canLeave()){document.getElementById('workspace-language').value=state.lang;return;}quotesController.discardChanges();}for(const controller of Object.values(extensionControllers)){if(controller.hasUnsavedChanges?.()||controller.isBusy?.()){if(!await controller.canLeave()){document.getElementById('workspace-language').value=state.lang;return;}controller.discardChanges?.();}}if(crmController?.canLeave&&!await crmController.canLeave()){document.getElementById('workspace-language').value=state.lang;return;}if(dialog.open&&!await canDiscardDialog()){document.getElementById('workspace-language').value=state.lang;return;}for(const controller of Object.values(extensionControllers))controller.deactivate?.();state.lang=value;const languageUrl=new URL(location.href);languageUrl.searchParams.set('lang',value);history.replaceState(null,'',languageUrl.pathname+languageUrl.search+languageUrl.hash);try{localStorage.setItem(languageKey,value);}catch(_){}translateShell();notificationsController?.refresh();document.getElementById('breadcrumb-current').textContent=t('nav.'+state.tab);document.title=t('nav.'+state.tab)+' · GYUTRON Workspace';if(dialog.open){dialog.close();state.modal=null;}loadPage(); }
  let searchTimer;let searchId=0;
  function openCommand() { if(document.querySelector('dialog[open]:not(#command-dialog)'))return;if(!commandDialog.open){commandDialog._workspaceOpener=document.activeElement;commandDialog.show();}const input=document.getElementById('command-input');input.value='';renderCommandNavigation();input.focus(); }
  function commandNavigation(query='') {
    const needle=query.trim().toLocaleLowerCase(localeCode());
    const matches=value=>value.toLocaleLowerCase(localeCode()).includes(needle);
    const visible=Array.from(document.querySelectorAll('[data-nav]')).filter(el=>!el.hidden).map(el=>el.dataset.nav).filter(tab=>tab!=='audit'||can('audit'));
    const modules=visible.filter(tab=>!needle||matches(t('nav.'+tab))||matches(tab)).map(tab=>'<button class="command-result" type="button" data-command-go="'+attr(tab)+'"><span>'+esc(t('nav.'+tab))+'</span>'+icon(tab)+'</button>');
    const subpages=needle?commandSubpages.filter(([tab,,en,zh])=>visible.includes(tab)&&(matches(en)||matches(zh))).map(([tab,url,en,zh])=>'<a class="command-result" data-command-link data-command-subpage href="'+attr(url)+'"><span>'+esc(state.lang==='zh'?zh:en)+'</span><small>'+esc(t('nav.'+tab))+'</small></a>'):[];
    return modules.length||subpages.length?'<p class="command-group-label">'+esc(t('quickNavigation'))+'</p>'+modules.concat(subpages).join(''):'';
  }
  function renderCommandNavigation() { document.getElementById('command-results').innerHTML=commandNavigation(); }
  async function searchCommand(query) {
    const id=++searchId,target=document.getElementById('command-results');if(!query.trim()){renderCommandNavigation();return;}const navigation=commandNavigation(query);
    target.innerHTML=navigation+'<div class="empty-state empty-state-command"><p>'+esc(t('loading'))+'</p></div>';
    try{const result=await api('workspace/search?q='+encodeURIComponent(query));if(id!==searchId||!commandDialog.open)return;const rows=result.data||[];const records=rows.map(row=>'<a class="command-result" href="'+attr(row.route?.startsWith('#')?row.route:'#'+(row.route||'customers?record='+encodeURIComponent(row.id)+'&record_type='+encodeURIComponent(row.resource)))+'" data-command-link><span>'+esc(row.title)+'</span><small>'+esc(row.subtitle||row.resource)+'</small></a>').join('');target.innerHTML=navigation+(rows.length?(navigation?'<p class="command-group-label">'+esc(t('searchResults'))+'</p>':'')+records:navigation?'':'<div class="empty-state empty-state-command"><p>'+esc(t('searchNoResults'))+'</p></div>');}
    catch(error){if(id===searchId)target.innerHTML=navigation+'<div class="error-banner" role="alert">'+esc(error.message)+'</div>';}
  }
  document.addEventListener('click',async(event)=>{
    const el=event.target.closest('button,a');if(!el)return;
    if(el.hasAttribute('data-pin-filter')){
      const params=new URLSearchParams(state.params);
      if(params.get('pinned')==='true')params.delete('pinned');else params.set('pinned','true');
      for(const key of ['page','view_id','record','record_type'])params.delete(key);
      navigate('customers',params);return;
    }
    if(el.hasAttribute('data-customer-pin')){
      const id=el.dataset.customerPin,unpin=el.getAttribute('aria-pressed')==='true',route=location.hash;
      el.disabled=true;
      try{
        await api('workspace/customer-pins/'+encodeURIComponent(id),{method:unpin?'DELETE':'PUT'});
        if(location.hash!==route)return;
        if(unpin&&state.params.get('pinned')==='true'&&page.querySelectorAll('[data-customer-pin]').length===1&&Number(state.params.get('page'))>1){
          const params=new URLSearchParams(state.params);params.set('page',String(Number(params.get('page'))-1));navigate('customers',params);return;
        }
        await loadPage();
        if(location.hash===route)(Array.from(page.querySelectorAll('[data-customer-pin]')).find(x=>x.dataset.customerPin===id)||page.querySelector('[data-pin-filter]'))?.focus({preventScroll:true});
      }catch(error){if(location.hash===route)toast(error.message,true);}
      finally{el.disabled=false;}
      return;
    }
    if(el.hasAttribute('data-create-quote')||el.hasAttribute('data-view-quotes')){if(dialog.open){await closeRecordDialog();if(dialog.open)return;}const params=new URLSearchParams();if(el.dataset.rfq)params.set('rfq_id',el.dataset.rfq);if(el.dataset.customer)params.set('customer_id',el.dataset.customer);if(el.dataset.opportunity)params.set('opportunity_id',el.dataset.opportunity);if(el.hasAttribute('data-create-quote'))params.set('new','1');navigate('quotes',params);return;}
    if(el.hasAttribute('data-confirm-cancel'))return finishConfirmation(false);
    if(el.hasAttribute('data-confirm-accept'))return finishConfirmation(true);
    if(el.hasAttribute('data-overview-jump')&&state.tab==='overview'){
      const target=document.getElementById('overview-adviser');
      target?.focus({preventScroll:true});target?.scrollIntoView({behavior:'instant',block:'start'});return;
    }
    if(state.tab==='overview'&&el.hasAttribute('data-workbench-retry')){
      page.querySelector('[data-overview-work][aria-current="true"]')?.focus({preventScroll:true});
      return loadOverviewWorkbench(state.pageData,state.loadId,overviewWork());
    }
    if(state.tab==='overview'&&el.hasAttribute('data-catalogue-retry')){
      const host=page.querySelector('[data-overview-catalogue]');
      host.setAttribute('aria-busy','true');host.focus({preventScroll:true});
      host.innerHTML='<div class="loading-state overview-workbench-state" role="status"><span class="loading-bar"></span><p>'+esc(t('loading'))+'</p></div>';
      return loadOverviewCatalogue(state.loadId,state.controller.signal);
    }
    if(el.hasAttribute('data-refresh'))return loadPage();
    if(el.hasAttribute('data-go'))return navigate(el.dataset.go);
    if(el.hasAttribute('data-close-dialog')){closeRecordDialog();return;}
    if(el.hasAttribute('data-create'))return openForm(el.dataset.create,null,{customer:el.dataset.customer,opportunity:el.dataset.opportunity});
    if(el.hasAttribute('data-record'))return openRecord(el.dataset.record,el.dataset.id,false,el.hasAttribute('data-quick-edit'));
    if(el.hasAttribute('data-edit-current')){const current=state.modal;return current&&openForm(current.resource,current.row);}
    if(el.hasAttribute('data-archive-current'))return archiveCurrent(false);
    if(el.hasAttribute('data-restore-current'))return archiveCurrent(true);
    if(el.hasAttribute('data-page')){const params=new URLSearchParams(state.params);params.set('page',el.dataset.page);return navigate(state.tab,params);}
    if(el.hasAttribute('data-clear-filters'))return navigate(state.tab,state.tab==='customers'?customerFilterScope():undefined);
    if(el.hasAttribute('data-toggle-archived'))return changeFilter('archived',state.params.get('archived')==='true'?'':'true');
    if(el.hasAttribute('data-view')){state.pipelineMode=el.dataset.view;return renderList('pipeline',state.pageData);}
    if(el.hasAttribute('data-intake'))return navigate('inbox',new URLSearchParams({resource:el.dataset.intake}));
    if(el.hasAttribute('data-intake-queue')){if((inboxActionParams().get('status')||'')!==el.dataset.intakeQueue)changeFilter('status',el.dataset.intakeQueue);return;}
    if(el.hasAttribute('data-intake-reset')){const params=inboxActionParams();for(const key of ['q','status','page','record','record_type'])params.delete(key);return navigate('inbox',params);}
    if(el.hasAttribute('data-task-toggle')){
      const taskId=el.dataset.taskToggle,tab=state.tab,hash=location.hash,loadId=state.loadId,modal=state.modal,dialogOpen=dialog.open,confirmationOpen=confirmationDialog.open,openDialog=document.querySelector('dialog[open]:not(#command-dialog)'),index=Math.max(0,Array.from(page.querySelectorAll('[data-task-toggle]')).indexOf(el));
      const current=expectedLoad=>state.tab===tab&&location.hash===hash&&state.loadId===expectedLoad&&state.modal===modal&&dialog.open===dialogOpen&&confirmationDialog.open===confirmationOpen&&document.querySelector('dialog[open]:not(#command-dialog)')===openDialog;
      const canRestoreFocus=()=>{const active=document.activeElement;return !active||active===el||active===document.body||!active.isConnected;};
      el.disabled=true;
      try{const result=await api('tasks/'+encodeURIComponent(taskId),{method:'PATCH',body:{version:Number(el.dataset.version),status:el.dataset.status==='done'?'open':'done'}});if(!current(loadId))return;const active=document.activeElement,restoreFocus=canRestoreFocus();toast(t('saved'));if(active&&active!==el&&active!==document.body&&active.isConnected&&page.contains(active)){const saved=unwrap(result);if(saved&&recordId(saved)===taskId&&Number.isSafeInteger(saved.version)&&saved.version>Number(el.dataset.version)&&['open','in_progress','done'].includes(saved.status)&&typeof saved.title==='string'&&saved.title.trim()){el.dataset.version=String(saved.version);el.dataset.status=saved.status;const done=saved.status==='done',label=t(done?'reopenTaskAction':'completeTaskAction');el.setAttribute('aria-pressed',String(done));el.setAttribute('title',label);el.setAttribute('aria-label',label+': '+saved.title);const text=el.querySelector('.task-completion-label'),glyph=el.querySelector('svg');if(text)text.textContent=t(done?'reopenTaskShort':'completeTaskShort');if(glyph)glyph.outerHTML=icon(done?'refresh-cw':'check');}return;}const pending=loadPage(),refreshLoadId=state.loadId;await pending;if(!current(refreshLoadId)||!restoreFocus||!canRestoreFocus())return;const actions=Array.from(page.querySelectorAll('[data-task-toggle]')).filter(button=>!button.disabled&&!button.hidden),target=actions.find(button=>button.dataset.taskToggle===taskId)||actions[Math.min(index,actions.length-1)]||document.getElementById('workspace-main');target?.focus?.({preventScroll:true});}
      catch(error){if(current(loadId))toast(error.message,true);}finally{el.disabled=false;}
      return;
    }
    if(el.hasAttribute('data-backup-now'))return openBackupForm();
    if(el.hasAttribute('data-add-member'))return openMemberForm();
    if(el.hasAttribute('data-edit-member'))return openMemberForm(state.members.find((row)=>row.id===el.dataset.editMember));
    if(el.hasAttribute('data-reset-member'))return openPasswordForm(el.dataset.resetMember);
    if(el.hasAttribute('data-support-preview')||el.hasAttribute('data-support-copy')){
      const current=state.modal;
      if(!dialog.contains(el)||current?.resource!=='intake/support'||!can('write')||!current.row)return;
      const draft=supportReply(current.row);if(!draft)return;
      if(el.hasAttribute('data-support-copy'))return copySupportReply(el.dataset.supportCopy,draft);
      if(state.testMode)toggleSupportPreview(el,draft);
      return;
    }
    if(el.hasAttribute('data-convert-intake'))return openConversionForm();
    if(el.hasAttribute('data-command-link'))commandDialog.close();
    if(el.hasAttribute('data-close-command')){commandDialog.close();return;}
    if(el.hasAttribute('data-command-go')){commandDialog.close();return navigate(el.dataset.commandGo);}
    if(el.hasAttribute('data-command-record')){commandDialog.close();if(el.dataset.commandRecord==='quotes'){if(dialog.open){await closeRecordDialog();if(dialog.open)return;}navigate('quotes',new URLSearchParams({id:el.dataset.id}));return;}return openRecord(el.dataset.commandRecord,el.dataset.id);}
  });
  document.addEventListener('submit',(event)=>{const form=event.target;if(form.hasAttribute('data-filter-form')){event.preventDefault();changeFilter('q',new FormData(form).get('q'));}if(form.hasAttribute('data-record-form')){event.preventDefault();saveRecord(form);}if(form.hasAttribute('data-member-form')){event.preventDefault();saveMember(form);}if(form.hasAttribute('data-password-form')){event.preventDefault();savePassword(form);}if(form.hasAttribute('data-conversion-form')){event.preventDefault();saveConversion(form);}if(form.hasAttribute('data-backup-form')){event.preventDefault();createBackup(form);}});
  document.addEventListener('change',(event)=>{const el=event.target;if(el.hasAttribute('data-filter'))changeFilter(el.dataset.filter,el.value);if(el.id==='workspace-language'||el.hasAttribute('data-settings-language'))setLanguage(el.value);if(el.name==='currency'){const amount=el.form.querySelector('[name=amount]');if(amount)amount.step=minorDigits(el.value)===0?'1':'0.01';}if(el.name==='customer_id'&&el.form&&dialog.contains(el.form)){const opportunity=el.form.querySelector('[name=opportunity_id]');if(opportunity){opportunity.innerHTML='<option value="">'+esc(t('noOpportunity'))+'</option>';refreshOpportunityOptions(el.form,el.value);}}});
  document.addEventListener('submit',event=>{
    const form=event.target;
    if(!form.hasAttribute('data-overview-assistant')||state.tab!=='overview')return;
    event.preventDefault();
    if(!page.contains(form)||!can('write')||(state.overviewQuestion&&location.hash==='#agent'))return;
    const input=form.elements.namedItem('question'),question=input.value.trim();
    if(!question){input.value='';input.reportValidity();return;}
    state.overviewQuestion=question;
    navigate('agent');
  });
  let relationTimer;let relationSequence=0;
  document.addEventListener('input',(event)=>{const input=event.target;if(!input.hasAttribute('data-relation-search'))return;clearTimeout(relationTimer);const sequence=++relationSequence;relationTimer=setTimeout(async()=>{const resource=input.dataset.relationSearch;const select=input.parentElement.querySelector('select');const customerAtSearch=input.form?.querySelector('[name=customer_id]')?.value||'';const params=new URLSearchParams({q:input.value,limit:'30'});if(resource==='opportunities'){const customer=input.form?.querySelector('[name=customer_id]')?.value;if(customer)params.set('customer_id',customer);}try{const result=await api(resource+'?'+params);if(sequence!==relationSequence||!input.isConnected||select.disabled||(resource==='opportunities'&&(input.form?.querySelector('[name=customer_id]')?.value||'')!==customerAtSearch))return;const selected=select.value;const selectedTitle=select.selectedOptions[0]?.textContent||(resource==='customers'?t('customer'):selected);const rows=result.data || [];const options=[['',resource==='customers'?t('chooseCustomer'):t('noOpportunity')]].concat(rows.map((row)=>[recordId(row),row.name || row.title]));if(selected&&!options.some((option)=>option[0]===selected))options.push([selected,selectedTitle]);select.innerHTML=options.map(([id,title])=>'<option value="'+attr(id)+'"'+(id===selected?' selected':'')+'>'+esc(title)+'</option>').join('');}catch(error){if(input.isConnected)toast(error.message,true);}},280);});
  document.getElementById('command-trigger').addEventListener('click',()=>{if(commandDialog.open)commandDialog.close();else openCommand();});
  document.getElementById('command-input').addEventListener('input',(event)=>{clearTimeout(searchTimer);const value=event.target.value;searchTimer=setTimeout(()=>searchCommand(value),250);});
  document.getElementById('mobile-nav-toggle').addEventListener('click',()=>{const sidebar=document.getElementById('workspace-sidebar');const open=!sidebar.classList.contains('is-open');if(!open)return closeSidebar();sidebar.inert=false;sidebar.classList.add('is-open');sidebar.setAttribute('role','dialog');sidebar.setAttribute('aria-modal','true');document.querySelector('.workspace-content').inert=true;document.getElementById('sidebar-overlay').hidden=false;document.getElementById('mobile-nav-toggle').setAttribute('aria-expanded','true');sidebar.querySelector('a').focus();});
  document.getElementById('sidebar-overlay').addEventListener('click',closeSidebar);
  document.addEventListener('keydown',(event)=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();closeSidebar();if(commandDialog.open)commandDialog.close();else openCommand();}if(event.key==='Escape')closeSidebar();if(event.key==='Tab'&&document.getElementById('workspace-sidebar').classList.contains('is-open')){const controls=Array.from(document.getElementById('workspace-sidebar').querySelectorAll('a,button,select,input')).filter((el)=>!el.hidden&&!el.disabled&&el.type!=='hidden');const first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}if(commandDialog.open&&['ArrowDown','ArrowUp'].includes(event.key)){const buttons=Array.from(commandDialog.querySelectorAll('.command-result'));if(!buttons.length)return;event.preventDefault();const current=buttons.indexOf(document.activeElement);buttons[(current+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus();}});
  dialog.addEventListener('input',()=>{if(dialog.querySelector('form'))dialog.dataset.dirty='true';});
  dialog.addEventListener('change',()=>{if(dialog.querySelector('form'))dialog.dataset.dirty='true';});
  dialog.addEventListener('cancel',(event)=>{
    event.preventDefault();
    const preview=dialog.querySelector('[data-support-preview][aria-expanded="true"]');
    if(preview){toggleSupportPreview(preview);return;}
    closeRecordDialog();
  });
  confirmationDialog.addEventListener('cancel',(event)=>{event.preventDefault();finishConfirmation(false);});
  dialog.addEventListener('close',()=>{if(dialog.dataset.routeClosing==='true'){delete dialog.dataset.routeClosing;if(!dialog.open){dialog.dataset.busy='false';state.modal=null;}return;}if(dialog.open)return;dialog.dataset.busy='false';dialog.querySelectorAll('input[type=password],[name=token]').forEach((input)=>{input.value='';});state.modal=null;if(location.hash!==dialog.dataset.recordRoute)return;const params=new URLSearchParams(state.params);if(params.has('record')||(state.tab==='memory'&&params.has('document'))){params.delete('record');params.delete('record_type');params.delete('document');state.params=params;history.replaceState(null,'','#'+state.tab+(params.toString()?'?'+params:''));state.renderedHash=location.hash;}});
  commandDialog.addEventListener('close',()=>{searchId++;clearTimeout(searchTimer);});
  window.addEventListener('beforeunload',event=>{if((dialog.open&&(dialog.dataset.dirty==='true'||dialog.dataset.busy==='true'))||quotesController?.hasUnsavedChanges()||quotesController?.isBusy()||crmController?.hasUnsavedChanges?.()||crmController?.isBusy?.()||Object.values(extensionControllers).some(controller=>controller.hasUnsavedChanges?.()||controller.isBusy?.())){event.preventDefault();event.returnValue='';}});
  window.addEventListener('hashchange',route);
  mobileMedia.addEventListener('change',closeSidebar);
  function modeControllers(){return [quotesController,...Object.values(extensionControllers),crmController,notificationsController].filter(Boolean);}
  async function changeTestMode(){
    if(modeSwitching)return;modeSwitching=true;translateShell();
    try{
      const result=await switchWorkspaceTestMode({enabled:!state.testMode,href:location.href,activeWrites:()=>activeWrites,isBusy:()=>workspaceInitializing||dialog.dataset.busy==='true'||confirmationDialog.open||modeControllers().some(controller=>controller.isBusy?.()),canLeave:async()=>{for(const controller of modeControllers())if(controller.canLeave&&!await controller.canLeave())return false;if(dialog.open&&!await canDiscardDialog())return false;return true;},discard:()=>{modeNavigating=true;for(const controller of modeControllers()){controller.discardChanges?.();controller.deactivate?.();}notificationsController?.destroy?.();state.loadId++;routeSequence++;state.controller?.abort();modeAbort.abort();if(commandDialog.open)commandDialog.close();if(dialog.open){dialog.dataset.dirty='false';dialog.dataset.routeClosing='true';dialog.close();}state.modal=null;},persist:enabled=>sessionStorage.setItem('gyutron.workspace.test-mode.v1',enabled?'1':'0'),reload:target=>location.assign(target)});
      if(!result.changed&&result.reason==='busy')toast(t('testModeBusy'),true);
    }catch(error){toast(error.message,true);}finally{if(!modeNavigating){modeSwitching=false;translateShell();}}
  }
  function saveDemoFile(file){const url=URL.createObjectURL(new Blob([file.content],{type:file.mime||'application/octet-stream'})),link=document.createElement('a');link.href=url;link.download=file.filename.startsWith('demo-')?file.filename:'demo-'+file.filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  function printDemoQuote(){const source=page.querySelector('.quote-document');if(!source)return;const origin=location.origin;const html='<!doctype html><html lang="'+(state.lang==='zh'?'zh-CN':'en')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>DEMO · GYUTRON</title><link rel="stylesheet" href="'+origin+'/brand-tokens.css">'+['workspace.css','design-system.css','quotes.css'].map(file=>'<link rel="stylesheet" href="'+origin+'/admin/assets/'+file+'">').join('')+'</head><body class="workspace-body demo-print-mode"><div class="demo-print-notice">DEMO · '+esc(state.lang==='zh'?'模拟报价 · 仅供产品演示':'Sample quotation · Product demonstration only')+'</div>'+source.outerHTML+'</body></html>';const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));window.open(url,'_blank','noopener');setTimeout(()=>URL.revokeObjectURL(url),60000);}
  async function performDemoAction(control){
    if(!state.testMode||modeNavigating)return;
    if(control.dataset.demoAction==='print-quote')return printDemoQuote();
    try{const workspace=await ensureDemo();if(control.dataset.demoAction==='orders'){const result=await api('operations/records?entity=orders&limit=30'),rows=result.data||[];showDialog(dialogHeader(state.lang==='zh'?'模拟订单':'Sample orders')+'<div class="dialog-body"><div class="table-wrap"><table><thead><tr><th>'+esc(t('reference'))+'</th><th>'+esc(t('customer'))+'</th><th>'+esc(t('status'))+'</th><th>'+esc(t('amount'))+'</th></tr></thead><tbody>'+rows.map(row=>'<tr><td>'+esc(row.external_id||row.order_number||row.id)+'</td><td>'+esc(row.customer_name||row.company||'—')+'</td><td>'+esc(human(row.status)||'—')+'</td><td>'+esc(money(row.amount_minor_exact??row.amount_minor??row.total_minor??0,row.currency||'USD'))+'</td></tr>').join('')+'</tbody></table></div></div>');return;}saveDemoFile(await workspace.exportData(control.dataset.demoPath||'export?resource=customers'));}catch(error){toast(error.message,true);}
  }
  document.addEventListener('click',event=>{const mode=event.target.closest('#workspace-test-mode');if(mode){event.preventDefault();event.stopImmediatePropagation();changeTestMode();return;}const action=event.target.closest('[data-demo-action]');if(state.testMode&&action){event.preventDefault();event.stopImmediatePropagation();performDemoAction(action);return;}if(!state.testMode)return;const link=event.target.closest('a[href]');if(!link)return;const url=new URL(link.href,location.href);if((url.origin===location.origin&&/^\/admin(?:\/|$)/.test(url.pathname)&&!link.getAttribute('href').startsWith('#'))||['mailto:','tel:','sms:'].includes(url.protocol)||url.hostname.endsWith('.example')){event.preventDefault();event.stopImmediatePropagation();toast(t('testModeBlocked'));}},true);
  document.addEventListener('auxclick',event=>{if(!state.testMode)return;const link=event.target.closest('a[href]');if(!link)return;const url=new URL(link.href,location.href);if((url.origin===location.origin&&/^\/admin(?:\/|$)/.test(url.pathname)&&!link.getAttribute('href').startsWith('#'))||['mailto:','tel:','sms:'].includes(url.protocol)||url.hostname.endsWith('.example')){event.preventDefault();event.stopImmediatePropagation();}},true);
  document.addEventListener('submit',event=>{if(modeNavigating){event.preventDefault();event.stopImmediatePropagation();return;}if(state.testMode&&new URL(event.target.action||location.href,location.href).pathname==='/admin/logout'){event.preventDefault();event.stopImmediatePropagation();changeTestMode();}},true);
  async function initializeWorkspace(){
    try{await loadAdditionalLocales();}catch(_){}
    translateShell();
    try{const data=unwrap(await api('bootstrap'));if(data.principal)state.principal={...state.principal,...data.principal};if(data.permissions)state.permissions=data.permissions;if(data.csrfToken)state.csrf=data.csrfToken;if(data.workspace?.timezone)state.timezone=data.workspace.timezone;try{const directory=await api('assignees');state.assignees=directory.data || [];}catch(_){}translateShell();}
    catch(error){if(error.status===401)toast(error.message,true);}
    finally{workspaceInitializing=false;translateShell();route();initializeNotifications();}
  }
  initializeWorkspace();
})();`;
