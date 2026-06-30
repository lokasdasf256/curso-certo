const courseCatalog = {
  informatica: {
    title: "Informática Básica",
    description: "Aprenda a usar o computador e as principais ferramentas digitais.",
    modules: [
      {
        title: "Primeiros passos",
        lessons: [
          ["Conhecendo o computador", "8 minutos"],
          ["Teclado e atalhos essenciais", "12 minutos"],
          ["Navegando com segurança", "10 minutos"],
          ["Organizando arquivos e pastas", "14 minutos"],
          ["Atividade prática", "20 minutos"],
        ],
      },
      {
        title: "Internet e produtividade",
        lessons: [
          ["Pesquisando na internet", "12 minutos"],
          ["Criando documentos", "18 minutos"],
          ["Planilhas básicas", "20 minutos"],
          ["Comunicação por e-mail", "12 minutos"],
        ],
      },
      {
        title: "Projeto e certificação",
        lessons: [
          ["Armazenamento na nuvem", "14 minutos"],
          ["Projeto prático", "30 minutos"],
          ["Avaliação final", "25 minutos"],
        ],
      },
    ],
    activeLesson: 3,
    completed: 3,
    total: 12,
  },
  excel: {
    title: "Excel Profissional",
    description: "Organize dados, crie fórmulas e desenvolva planilhas profissionais.",
    lessons: [
      ["Conhecendo a interface do Excel", "10 minutos"],
      ["Criando sua primeira planilha", "15 minutos"],
      ["Fórmulas básicas", "18 minutos"],
      ["Formatando dados", "12 minutos"],
      ["Atividade prática", "25 minutos"],
    ],
    activeLesson: 0,
    completed: 0,
    total: 10,
  },
  web: {
    title: "Desenvolvimento Web",
    description: "Aprenda a criar páginas modernas usando HTML, CSS e JavaScript.",
    lessons: [
      ["Como a internet funciona", "9 minutos"],
      ["Estrutura de uma página HTML", "18 minutos"],
      ["Primeiros estilos com CSS", "20 minutos"],
      ["Interações com JavaScript", "22 minutos"],
      ["Construindo um projeto", "30 minutos"],
    ],
    activeLesson: 0,
    completed: 0,
    total: 18,
  },
  seguranca: {
    title: "Segurança Digital",
    description: "Proteja seus dados e reconheça os principais riscos na internet.",
    lessons: [
      ["Senhas realmente seguras", "10 minutos"],
      ["Reconhecendo golpes digitais", "14 minutos"],
      ["Privacidade nas redes sociais", "12 minutos"],
      ["Protegendo seus dispositivos", "16 minutos"],
      ["Teste de segurança", "20 minutos"],
    ],
    activeLesson: 0,
    completed: 0,
    total: 8,
  },
};

document.querySelectorAll("[data-notification-button]").forEach((button) => {
  button.addEventListener("click", () => {
    window.alert("Você não tem novas notificações.");
  });
});

const lockedCourseDialog = document.querySelector("#lockedCourseDialog");

if (lockedCourseDialog) {
  const lockedCourseMessage = document.querySelector("#lockedCourseMessage");

  document.querySelectorAll(".locked-course-button").forEach((button) => {
    button.addEventListener("click", () => {
      lockedCourseMessage.textContent = "Conclua o curso anterior primeiro para desbloquear este curso.";
      lockedCourseDialog.showModal();
    });
  });

  document.querySelectorAll("[data-close-course-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      lockedCourseDialog.close();
    });
  });
}

const editProfileButton = document.querySelector("#editProfileButton");
const profileForm = document.querySelector("#profileForm");

if (editProfileButton && profileForm) {
  const profileName = document.querySelector("#profileName");
  const profileEmail = document.querySelector("#profileEmail");
  const profileGoal = document.querySelector("#profileGoal");
  const profileDisplayName = document.querySelector("#profileDisplayName");
  const profileDisplayEmail = document.querySelector("#profileDisplayEmail");
  const profileInitials = document.querySelector("#profileInitials");
  const profileAvatarImage = document.querySelector("#profileAvatarImage");
  const avatarButton = document.querySelector("#avatarButton");
  const avatarInput = document.querySelector("#avatarInput");
  const profileFormActions = document.querySelector("#profileFormActions");
  const cancelProfileButton = document.querySelector("#cancelProfileButton");
  const profileSaveMessage = document.querySelector("#profileSaveMessage");
  const profileFields = [profileName, profileEmail, profileGoal];
  const defaultProfile = {
    name: "Lucas Almeida",
    email: "lucas.almeida@gmail.com",
    goal: "Entrar na área de tecnologia",
  };

  function getStoredProfile() {
    try {
      const savedProfile = JSON.parse(localStorage.getItem("cursoCertoProfileV2"));
      return savedProfile ? { ...defaultProfile, ...savedProfile } : defaultProfile;
    } catch {
      return defaultProfile;
    }
  }

  function saveProfile(profile) {
    try {
      localStorage.setItem("cursoCertoProfileV2", JSON.stringify(profile));
      return true;
    } catch {
      return false;
    }
  }

  function getInitials(name) {
    const nameParts = name.trim().split(/\s+/);
    const firstInitial = nameParts[0]?.[0] || "A";
    const lastInitial = nameParts.length > 1 ? nameParts.at(-1)[0] : "";
    return `${firstInitial}${lastInitial}`.toUpperCase();
  }

  function showProfile(profile) {
    profileName.value = profile.name;
    profileEmail.value = profile.email;
    profileGoal.value = profile.goal;
    profileDisplayName.textContent = profile.name;
    profileDisplayEmail.textContent = profile.email;
    profileInitials.textContent = getInitials(profile.name);
  }

  function setEditing(isEditing) {
    profileFields.forEach((field) => {
      field.disabled = !isEditing;
    });
    profileFormActions.classList.toggle("is-hidden", !isEditing);
    editProfileButton.classList.toggle("is-hidden", isEditing);

    if (isEditing) {
      profileName.focus();
    }
  }

  showProfile(getStoredProfile());

  try {
    const savedAvatar = localStorage.getItem("cursoCertoAvatar");

    if (savedAvatar) {
      profileAvatarImage.src = savedAvatar;
      profileAvatarImage.hidden = false;
      profileInitials.hidden = true;
    }
  } catch {
    // O avatar com as iniciais continua visível caso o armazenamento não esteja disponível.
  }

  avatarButton.addEventListener("click", () => {
    avatarInput.click();
  });

  avatarInput.addEventListener("change", () => {
    const selectedImage = avatarInput.files[0];

    if (!selectedImage || !selectedImage.type.startsWith("image/")) {
      return;
    }

    const imageReader = new FileReader();

    imageReader.addEventListener("load", () => {
      profileAvatarImage.src = imageReader.result;
      profileAvatarImage.hidden = false;
      profileInitials.hidden = true;
      profileSaveMessage.textContent = "Foto do perfil atualizada.";

      try {
        localStorage.setItem("cursoCertoAvatar", imageReader.result);
      } catch {
        profileSaveMessage.textContent = "Foto atualizada nesta página.";
      }
    });

    imageReader.readAsDataURL(selectedImage);
  });

  editProfileButton.addEventListener("click", () => {
    profileSaveMessage.textContent = "";
    setEditing(true);
  });

  cancelProfileButton.addEventListener("click", () => {
    showProfile(getStoredProfile());
    profileSaveMessage.textContent = "";
    setEditing(false);
  });

  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const updatedProfile = {
      name: profileName.value.trim(),
      email: profileEmail.value.trim(),
      goal: profileGoal.value,
    };

    const saved = saveProfile(updatedProfile);
    showProfile(updatedProfile);
    setEditing(false);
    profileSaveMessage.textContent = saved
      ? "Informações salvas com sucesso."
      : "Informações atualizadas nesta página.";
  });
}

const playLessonButton = document.querySelector("#playLessonButton");

function setPlayerState(isPlaying, statusText) {
  if (!playLessonButton) {
    return;
  }

  playLessonButton.classList.toggle("playing", isPlaying);
  playLessonButton.setAttribute("aria-label", isPlaying ? "Pausar aula" : "Reproduzir aula");
  playLessonButton.innerHTML = isPlaying
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 7v10M15 7v10"></path></svg>'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 8 6-8 6z"></path></svg>';
  document.querySelector(".video-status").textContent = statusText;
}

function loadCoursePage() {
  const courseTitle = document.querySelector("#coursePageTitle");
  const moduleList = document.querySelector("#moduleList");

  if (!courseTitle || !moduleList) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const courseKey = params.get("curso") || "informatica";
  const course = courseCatalog[courseKey] || courseCatalog.informatica;
  const courseModules = course.modules || [
    {
      title: "Conteúdo principal",
      lessons: course.lessons,
    },
  ];
  const courseLessons = courseModules.flatMap((module) => module.lessons);
  const courseDescription = document.querySelector("#courseDescription");
  const currentLessonNumber = document.querySelector("#currentLessonNumber");
  const currentLessonDuration = document.querySelector("#currentLessonDuration");
  const currentLessonTitle = document.querySelector("#currentLessonTitle");
  const lessonCourseName = document.querySelector("#lessonCourseName");
  const lessonProgressText = document.querySelector("#lessonProgressText");
  const lessonProgressBar = document.querySelector("#lessonProgressBar");
  const courseProgressTrack = document.querySelector("#courseProgressTrack");
  const courseProgressBadge = document.querySelector("#courseProgressBadge");
  const moduleCount = document.querySelector("#moduleCount");
  const completeLessonButton = document.querySelector("#completeLessonButton");
  let selectedLessonIndex = course.activeLesson;
  let completedLessons = course.completed;
  const completedInCurrentSession = new Set();

  function updateProgress() {
    const progress = Math.round((completedLessons / course.total) * 100);
    lessonProgressText.textContent = `${completedLessons} de ${course.total} aulas`;
    lessonProgressBar.style.width = `${progress}%`;
    courseProgressBadge.textContent = `${progress}% concluído`;
    courseProgressTrack.setAttribute("aria-valuenow", progress);
  }

  function updateCompleteButton() {
    const isCompleted = completedInCurrentSession.has(selectedLessonIndex);
    completeLessonButton.classList.toggle("completed", isCompleted);
    completeLessonButton.querySelector("span").textContent = isCompleted
      ? "Aula concluída"
      : "Marcar como concluída";
  }

  function selectLesson(index) {
    const [title, duration] = courseLessons[index];
    selectedLessonIndex = index;
    currentLessonNumber.textContent = `Aula ${index + 1}`;
    currentLessonDuration.textContent = duration;
    currentLessonTitle.textContent = title;
    document.querySelectorAll(".lesson-row").forEach((row, rowIndex) => {
      row.classList.toggle("active", rowIndex === index);
    });

    const selectedRow = document.querySelectorAll(".lesson-row")[index];
    const selectedModule = selectedRow.closest(".course-module");

    document.querySelectorAll(".course-module").forEach((moduleCard) => {
      const isSelectedModule = moduleCard === selectedModule;
      moduleCard.classList.toggle("is-open", isSelectedModule);
      moduleCard.querySelector(".module-toggle").setAttribute("aria-expanded", isSelectedModule);
    });

    updateCompleteButton();
    setPlayerState(false, "Aula pronta para começar");
  }

  function renderModules() {
    moduleList.innerHTML = "";
    let lessonIndex = 0;

    courseModules.forEach((module, moduleIndex) => {
      const moduleCard = document.createElement("article");
      const moduleToggle = document.createElement("button");
      const moduleLessons = document.createElement("div");
      const lessonList = document.createElement("ol");
      const firstLessonIndex = lessonIndex;
      const lastLessonIndex = firstLessonIndex + module.lessons.length - 1;
      const containsSelectedLesson =
        selectedLessonIndex >= firstLessonIndex && selectedLessonIndex <= lastLessonIndex;

      moduleCard.className = `course-module${containsSelectedLesson ? " is-open" : ""}`;
      moduleToggle.className = "module-toggle";
      moduleToggle.type = "button";
      moduleToggle.setAttribute("aria-expanded", containsSelectedLesson);
      moduleToggle.innerHTML = `
        <span class="module-number">${String(moduleIndex + 1).padStart(2, "0")}</span>
        <span class="module-title">
          <small>Módulo ${moduleIndex + 1}</small>
          <strong>${module.title}</strong>
        </span>
        <span class="module-lesson-total">${module.lessons.length} aulas</span>
        <span class="module-chevron" aria-hidden="true">⌄</span>
      `;

      moduleToggle.addEventListener("click", () => {
        const shouldOpen = !moduleCard.classList.contains("is-open");

        document.querySelectorAll(".course-module").forEach((card) => {
          card.classList.remove("is-open");
          card.querySelector(".module-toggle").setAttribute("aria-expanded", "false");
        });

        if (shouldOpen) {
          moduleCard.classList.add("is-open");
          moduleToggle.setAttribute("aria-expanded", "true");
        }
      });

      moduleLessons.className = "module-lessons";
      lessonList.className = "lesson-list";

      module.lessons.forEach(([title, duration]) => {
        const currentLessonIndex = lessonIndex;
        const item = document.createElement("li");
        const button = document.createElement("button");
        const isCompleted = currentLessonIndex < completedLessons;
        const isActive = currentLessonIndex === selectedLessonIndex;

        button.type = "button";
        button.className = `lesson-row${isCompleted ? " completed" : ""}${isActive ? " active" : ""}`;
        button.innerHTML = `
          <span class="lesson-number">${isCompleted ? "✓" : currentLessonIndex + 1}</span>
          <span>
            <strong>${title}</strong>
            <small>${duration}</small>
          </span>
          <span class="lesson-play-indicator" aria-hidden="true">▶</span>
        `;
        button.addEventListener("click", () => selectLesson(currentLessonIndex));

        item.appendChild(button);
        lessonList.appendChild(item);
        lessonIndex += 1;
      });

      moduleLessons.appendChild(lessonList);
      moduleCard.append(moduleToggle, moduleLessons);
      moduleList.appendChild(moduleCard);
    });
  }

  courseTitle.textContent = course.title;
  courseDescription.textContent = course.description;
  lessonCourseName.textContent = `Curso: ${course.title}`;
  moduleCount.textContent = `${courseModules.length} módulos`;
  document.title = `${course.title} | Curso Certo`;

  updateProgress();
  renderModules();
  selectLesson(selectedLessonIndex);

  completeLessonButton.addEventListener("click", () => {
    completedInCurrentSession.add(selectedLessonIndex);

    if (selectedLessonIndex >= completedLessons) {
      completedLessons = selectedLessonIndex + 1;
    }

    const selectedRow = document.querySelectorAll(".lesson-row")[selectedLessonIndex];
    selectedRow.classList.add("completed");
    selectedRow.querySelector(".lesson-number").textContent = "✓";
    updateProgress();
    updateCompleteButton();
  });
}

loadCoursePage();

if (playLessonButton) {
  playLessonButton.addEventListener("click", () => {
    const isPlaying = !playLessonButton.classList.contains("playing");
    setPlayerState(isPlaying, isPlaying ? "Reproduzindo aula" : "Aula pausada");
  });
}
